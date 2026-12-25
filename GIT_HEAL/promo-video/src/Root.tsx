import React from 'react';
import { Composition } from 'remotion';
import { ExactWebsitePromo } from './ExactWebsitePromo';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="SoigneExactWebsitePromo"
        component={ExactWebsitePromo}
        durationInFrames={1620}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
