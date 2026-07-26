import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const CameraContext = createContext(null);

export function CameraProvider({ children }) {

  const [stream, setStream] =
    useState(null);

  useEffect(() => {

    const initializeCamera =
      async () => {

        try {

          const mediaStream =
            await navigator.mediaDevices.getUserMedia({

              video: true,

              audio: false

            });

          setStream(mediaStream);

          console.log("Shared Camera Ready");

        }

        catch (err) {

          console.log(err);

        }

      };

    initializeCamera();

    return () => {

      stream?.getTracks().forEach(track => track.stop());

    };

  }, []);

  return (

    <CameraContext.Provider value={stream}>

      {children}

    </CameraContext.Provider>

  );

}

export function useCamera() {

  return useContext(CameraContext);

}