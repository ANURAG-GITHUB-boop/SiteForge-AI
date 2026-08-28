import React, { useMemo, useState } from 'react'
import SandpackErrorMonitor from './SandpackErrorMonitor';
import { SandpackLayout, SandpackPreview, SandpackProvider } from '@codesandbox/sandpack-react';
import {detectDependencies} from '../utils/sandpackUtils'

const FullPagePreview = ({files}) => {
    const [showErrorOverlay, setShowErrorOverlay] = useState(true)
    //convert liveFiles to sanpack format 
        const sandpackFiles = useMemo(() => {
            const spFiles = {};
            for (const [path, content] of Object.entries(files)) {
                spFiles[path] = {
                    code: content
                };
            }
            return spFiles;
        }, [files]);
    
        //detect depencies from import statemnts using liveFiles
        const dependencies = useMemo(()=>{
            if(!files) return;
            return detectDependencies(files)
        }, [files])
  return (
    <div className='h-screen w-screen bg0white overflow-hidden'>
        <SandpackProvider template='react' files={sandpackFiles} customSetup={{dependencies}} options={{
           externalResources: [
            "https://cdn.tailwindcss.com",
            "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
        ],
        logLevel: 0,
        }}className='h-full w-full'
         
            
        >
            <SandpackErrorMonitor onErrorChange={setShowErrorOverlay} />
            <SandpackLayout className='h-full w-full border-none! bg-transparent'>


                <SandpackPreview showNavigator={false} showRefreshButton={false} showOpenInCodeSandbox={false} showSandpackErrorOverlay={showErrorOverlay} 
                className='h-full w-full'
                />

            </SandpackLayout>


        </SandpackProvider>

    </div>
  )
}

export default FullPagePreview