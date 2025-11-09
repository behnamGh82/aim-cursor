import { useEffect, useState } from "react";

export default function App() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [shots, setShots] = useState([]);
  console.log(chrome.runtime.getURL("aim.png"));
  console.log(chrome.runtime.getURL("blood.png"));
  console.log(chrome.runtime.getURL("shoot.mp3"));


  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };

    const handleClick = (e) => {
      // پخش صدا
      const audio = new Audio(chrome.runtime.getURL("shoot.mp3"));
      audio.load();
      audio.play().catch(() => { });


      // ثبت shot با id ثابت
      const id = Date.now();
      setShots((prev) => [...prev, { x: e.clientX, y: e.clientY, id }]);

      // حذف shot بعد از 500ms
      setTimeout(() => {
        setShots((prev) => prev.filter((s) => s.id !== id));
      }, 500);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <>
      {/* Aim */}
      <div
        style={{
          position: "fixed",
          top: cursor.y - 25,
          left: cursor.x - 25,
          width: 50,
          height: 50,
          backgroundImage: `url(${chrome.runtime.getURL("aim.png")})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          pointerEvents: "none",
          zIndex: 999999,
        }}
      />

      {/* Shots / Blood */}
      {shots.map((s) => (
        <div
          key={s.id}
          style={{
            position: "fixed",
            top: s.y - 25,
            left: s.x - 25,
            width: 50,
            height: 50,
            backgroundImage: `url(${chrome.runtime.getURL("blood.png")})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            pointerEvents: "none",
            zIndex: 999999,
          }}
        />
      ))}
    </>
  );
}
