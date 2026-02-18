import { useState, useEffect } from "react";

export default function Clock3D() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const id = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    const hours = time.getHours() % 12;
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();

    const hourDeg = hours * 30 + minutes * 0.5;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const secondDeg = seconds * 6;

    const dateStr = time.toLocaleDateString(undefined, {
        weekday: "long",
        month: "short",
        day: "numeric",
    });

    return (
        <div className="clock-wrapper">
            <div className="clock-3d">
                <div className="clock-face">
                    {/* Hour markers */}
                    {Array.from({ length: 12 }, (_, i) => (
                        <div
                            key={i}
                            className="hour-marker"
                            style={{ transform: `rotate(${i * 30}deg)` }}
                        >
                            <div className="marker-dot" />
                        </div>
                    ))}

                    {/* Minute ticks */}
                    {Array.from({ length: 60 }, (_, i) =>
                        i % 5 !== 0 ? (
                            <div
                                key={`t${i}`}
                                className="minute-tick"
                                style={{ transform: `rotate(${i * 6}deg)` }}
                            />
                        ) : null
                    )}

                    {/* Hands */}
                    <div
                        className="hand hour-hand"
                        style={{ transform: `rotate(${hourDeg}deg)` }}
                    />
                    <div
                        className="hand minute-hand"
                        style={{ transform: `rotate(${minuteDeg}deg)` }}
                    />
                    <div
                        className="hand second-hand"
                        style={{ transform: `rotate(${secondDeg}deg)` }}
                    />

                    {/* Center cap */}
                    <div className="center-cap" />
                </div>
            </div>
            <p className="clock-date">{dateStr}</p>
        </div>
    );
}
