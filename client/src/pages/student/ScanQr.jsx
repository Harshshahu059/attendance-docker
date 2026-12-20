import './style/scanQr.css'
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import { verifyQr } from '../../store/student/verifyQr';
import { Html5Qrcode } from 'html5-qrcode';
import MobileRequired from '../../components/student/MobileRequired';


function ScanQr() {

    // const [text, setText] = useState("false");

    const dispatch = useDispatch();
    const { verifyQrStatus, verifyQrData, verifyQrLoading, verifyQrError } = useSelector((state) => state.verifyQrAuth);

    const qrRef = useRef(null);
    const html5QrCodeRef = useRef(null);

    const [isScanning, setIsScanning] = useState(false);
    const [status, setStatus] = useState("Camera inactive");

    const startScanner = async () => {
        if (isScanning) return;

        try {
            html5QrCodeRef.current = new Html5Qrcode("qr-reader");
            const config = {
                fps: 30,
                qrbox: { width: 300, height: 300 },
                aspectRatio: 1
            };


            await html5QrCodeRef.current.start(
                { facingMode: "environment" },
                config,
                (decodedText) => {
                    setStatus("QR Code Scanned Successfully");
                    setIsScanning(false);   // FORCE state change immediately
                    dispatch(verifyQr({ "qrSessionId": decodedText }));
                    console.log("Scanned:", decodedText);
                    html5QrCodeRef.current.stop()
                        .then(() => html5QrCodeRef.current.clear())
                        .catch(() => { });

                    // Call backend here

                    stopScanner();
                },
                () => { }
            );

            setIsScanning(true);
            setStatus("Scanning...");
        } catch (err) {
            setStatus("Camera permission denied");
            console.error(err);
        }
    };

    const stopScanner = async () => {
        console.log("Stopping ...");
        

        if (!html5QrCodeRef.current || !isScanning) return;
        console.log("Stopping scanner...");

        try {
            await html5QrCodeRef.current.stop();
            await html5QrCodeRef.current.clear();
            const video = document.querySelector("#qr-reader video");
            if (video && video.srcObject) {
                video.srcObject.getTracks().forEach(track => track.stop());
            }

            html5QrCodeRef.current = null;
            setIsScanning(false);
            setStatus("Scanner stopped");
        } catch (err) {
            console.error(err);
        }
    };

    const handleScanResult = (scanData) => {
        console.log("Scanned QR Data:", scanData);
        if (scanData) {
            dispatch(verifyQr({ "qrSessionId": scanData?.token }));
        }
    };

    // useEffect(() => {
    //     if (text !== "false") {
    //         handleScanResult(text);
    //         console.log("Scanned QR Data:", text);
    //         // Call backend here
    //     }
    // }, [text]);


    return (
        <>
            <div className="scanner-page">

                <div className="camera-container">
                    <div id="qr-reader" ref={qrRef}></div>

                    {isScanning && <div className="scan-line"></div>}
                </div>

                <div className="controls">

                    {!isScanning ? (
                        <div className="center-screen">
                            <button className="start-btn" onClick={startScanner}>
                                Start Scan
                            </button>
                        </div>
                    ) : (
                        <button className="stop-btn" onClick={stopScanner}>
                            Stop
                        </button>
                    )}

                </div>

            </div>

            <MobileRequired/>
        </>


    )
}


export default ScanQr