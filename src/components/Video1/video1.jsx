import React from "react";
import myVideo from '../../assets/video.mp4';

function VideoComponent(){
    return(
        <div className="video">
            <video src={myVideo}
            loop
            autoPlay
            muted
            style={{width: '100%', height: 'auto', borderRadius: '20px'}}>
                

            </video>
        </div>
    );
};

export default VideoComponent;