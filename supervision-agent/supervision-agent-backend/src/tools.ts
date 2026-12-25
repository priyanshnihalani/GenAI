import { TavilySearch } from "@langchain/tavily";
import { google } from 'googleapis';
import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import 'dotenv/config'
import fs from 'fs'

const searchEngine = new TavilySearch({
    maxResults: 5,
});

export const webSearch = async (
    queries: { query: string }[]
) => {
    const searchResults = await searchEngine.batch(queries as any);
    return searchResults;
};



/**
 * Defining Tools
*/

export const getCalanderEvents = tool(async ({ query }: { query: any }) => {

    // 1. Log at the very beginning to confirm the tool was called

    try {
        const auth = new google.auth.OAuth2({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            redirectUri: process.env.GOOGLE_REDIRECT_URI!
        });

        const tokens = fs.readFileSync('./src/tokens.json', 'utf-8');
        auth.setCredentials(JSON.parse(tokens));

        const calander = google.calendar({
            version: 'v3',
            auth,
        });

        const res = await calander.events.list({
            calendarId: 'primary',
            q: query.query,
            timeMin: query.timeMin || new Date().toISOString(),
            ...(query.timeMax && { timeMax: query.timeMax }),
            ...(query.maxResults && { maxResults: query.maxResults }),
            ...(query.singleEvents && { singleEvents: query.singleEvents ?? true }),
            ...(query.orderBy && { orderBy: query.orderBy }),
        });

        const calendarEvents = res.data.items || [];

        return JSON.stringify(calendarEvents.map((event: any) => ({
            id: event.id,
            summary: event.summary,
            start: event.start?.dateTime,
            end: event.end?.dateTime,
            description: event.description,
            location: event.location,
            attendees: event.attendees?.map((attendee: any) => attendee.email) || [],
        })) || []);

    } catch (error: any) {
        // 2. Catch and log any API or Authentication errors here!
        console.error(" Google Calendar API Error:", error.message || error);
        return `Error fetching events: ${error.message}`;
    }
}, {
    name: 'get_calendar_events',
    description: 'Get the calendar events for a given query',
    schema: z.object({
        query: z.object({
            query: z.string().describe('query to fetch calendar events').optional(),
            timeMin: z.string().describe('minimum time in ISO format').optional(),
            timeMax: z.string().describe('maximum time in ISO format').optional(),
            maxResults: z.number().describe('maximum number of results').optional(),
            singleEvents: z.boolean().describe('whether to return single events').optional(),
            orderBy: z.string().describe('order by').optional(),
        }).describe('query to fetch calendar events')
    })
});

export const createCalanderEvents = tool(async ({ query }: { query: any }) => {
    const auth = new google.auth.OAuth2({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        redirectUri: process.env.GOOGLE_REDIRECT_URI!
    });

    const tokens = fs.readFileSync('./src/tokens.json', 'utf-8');
    auth.setCredentials(JSON.parse(tokens));

    const calander = google.calendar({
        version: 'v3',
        auth,
    });

    try {
        const wantsMeet = query.conferenceDataVersion === 1;

        // 1. Build requestBody dynamically to avoid passing `undefined` properties
        const requestBody: Record<string, any> = {
            summary: query.summary,
            start: query.start,
            end: query.end,
        };

        if (query.recurrence) {
            requestBody.recurrence = query.recurrence;
        }


        if (query.description) {
            requestBody.description = query.description;
        }

        if (query.attendees) {
            requestBody.attendees = query.attendees;
        }

        if (query.reminderMinutes !== undefined) {
            requestBody.reminders = {
                useDefault: false,
                overrides: [
                    { method: 'popup', minutes: query.reminderMinutes },
                    { method: 'email', minutes: query.reminderMinutes },
                ],
            };
        }

        if (wantsMeet) {
            requestBody.conferenceData = {
                createRequest: {
                    requestId: `meet-${Date.now()}`,
                    conferenceSolutionKey: { type: 'hangoutsMeet' }
                }
            };
        }

        // 2. Call Google Calendar API
        const res = await calander.events.insert({
            calendarId: 'primary',
            sendUpdates: query.sendNotifications !== false ? 'all' : 'none',
            conferenceDataVersion: wantsMeet ? 1 : 0,
            requestBody: requestBody
        });

        return JSON.stringify(res.data);

    } catch (error: any) {
        console.error(" Error: ", error.message || error);
        return `Error creating events: ${error.message}`;
    }
}, {
    name: 'create_calendar_events',
    description: 'Create calendar events',
    schema: z.object({
        query: z.object({
            summary: z.string().describe('summary of the event'),
            description: z.string().describe('description of the event').optional(),
            recurrence: z.array(z.string().optional()).describe('List of RRULE strings for recurring events, e.g. ["RRULE:FREQ=WEEKLY;BYDAY=MO"] for weekly on Monday, or ["RRULE:FREQ=DAILY"] for daily').optional(),
            start: z.object({
                dateTime: z.string().describe('start time in ISO format (e.g. 2026-09-19T22:00:00+05:30)'),
                timeZone: z.string().describe('time zone in IANA format, default "Asia/Kolkata"'),
            }),
            end: z.object({
                dateTime: z.string().describe('end time in ISO format (e.g. 2026-09-20T00:00:00+05:30)'),
                timeZone: z.string().describe('time zone in IANA format, default "Asia/Kolkata"'),
            }),
            attendees: z.array(z.object({
                email: z.string().describe('email of the attendee')
            })).describe('attendees of the event').optional(),
            conferenceDataVersion: z.number().describe('Pass 1 to create a Google Meet link, 0 for no Google Meet').optional(),
            sendNotifications: z.boolean().describe('Set to true to send notification emails to attendees').optional(),
            reminderMinutes: z.number().describe('Number of minutes before the event start time to trigger notification/reminder (e.g. 30 for 30 minutes before)').optional(),
        }).describe('query to create calendar events')
    })
});

export const updateCalanderEvents = tool(async ({ query }: { query: any }) => {
    const auth = new google.auth.OAuth2({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        redirectUri: process.env.GOOGLE_REDIRECT_URI!
    });

    const tokens = fs.readFileSync('./src/tokens.json', 'utf-8');
    auth.setCredentials(JSON.parse(tokens));

    const calander = google.calendar({
        version: 'v3',
        auth,
    });

    try {
        const wantsMeet = query.conferenceDataVersion === 1;

        // 1. Build requestBody dynamically to avoid passing `undefined` properties
        const requestBody: Record<string, any> = {
            summary: query.summary,
            start: query.start,
            end: query.end,
        };

        if (query.description) {
            requestBody.description = query.description;
        }

        if (query.attendees) {
            requestBody.attendees = query.attendees;
        }

        if (query.reminderMinutes !== undefined) {
            requestBody.reminders = {
                useDefault: false,
                overrides: [
                    { method: 'popup', minutes: query.reminderMinutes },
                    { method: 'email', minutes: query.reminderMinutes },
                ],
            };
        }

        if (wantsMeet) {
            requestBody.conferenceData = {
                createRequest: {
                    requestId: `meet-${Date.now()}`,
                    conferenceSolutionKey: { type: 'hangoutsMeet' }
                }
            };
        }

        // 2. Call Google Calendar API
        const res = await calander.events.update({
            calendarId: 'primary',
            eventId: query.eventId,
            sendUpdates: query.sendNotifications !== false ? 'all' : 'none',
            conferenceDataVersion: wantsMeet ? 1 : 0,
            requestBody: requestBody,
        });

        return JSON.stringify(res.data);

    } catch (error: any) {
        console.error(" Error: ", error.message || error);
        return `Error creating events: ${error.message}`;
    }
}, {
    name: 'update_calendar_events',
    description: 'Update calendar events',
    schema: z.object({
        query: z.object({
            eventId: z.string().describe('event id to update'),
            summary: z.string().describe('summary of the event'),
            description: z.string().describe('description of the event').optional(),
            start: z.object({
                dateTime: z.string().describe('start time in ISO format (e.g. 2026-09-19T22:00:00+05:30)'),
                timeZone: z.string().describe('time zone in IANA format, default "Asia/Kolkata"'),
            }),
            end: z.object({
                dateTime: z.string().describe('end time in ISO format (e.g. 2026-09-20T00:00:00+05:30)'),
                timeZone: z.string().describe('time zone in IANA format, default "Asia/Kolkata"'),
            }),
            attendees: z.array(z.object({
                email: z.string().describe('email of the attendee')
            })).describe('attendees of the event').optional(),
            conferenceDataVersion: z.number().describe('Pass 1 to create a Google Meet link, 0 for no Google Meet').optional(),
            sendNotifications: z.boolean().describe('Set to true to send notification emails to attendees').optional(),
            reminderMinutes: z.number().describe('Number of minutes before the event start time to trigger notification/reminder (e.g. 30 for 30 minutes before)').optional(),
        }).describe('query to update calendar events')
    })
});

export const deleteCalanderEvents = tool(async ({ query }: { query: any }) => {
    const auth = new google.auth.OAuth2({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        redirectUri: process.env.GOOGLE_REDIRECT_URI!
    });

    const tokens = fs.readFileSync('./src/tokens.json', 'utf-8');
    auth.setCredentials(JSON.parse(tokens));

    const calander = google.calendar({
        version: 'v3',
        auth,
    });

    try {
        const res = await calander.events.delete({
            calendarId: 'primary',
            eventId: query.eventId,
        });

        return JSON.stringify(res.data);

    } catch (error: any) {
        console.error(" Error: ", error.message || error);
        return `Error deleting events: ${error.message}`;
    }
}, {
    name: 'delete_calendar_events',
    description: 'Delete calendar events',
    schema: z.object({
        query: z.object({
            eventId: z.string().describe('event id to delete')
        }).describe('query to delete calendar events')
    })
});