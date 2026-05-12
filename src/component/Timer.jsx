import React, { useEffect } from "react";

const Timer = (props) => {
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('타이머 실행 중...');
    }, 1000);

    // 컴포넌트가 사라질 때 타이머를 청소(Clean-up)
    return () => {
      clearInterval(timer);
      console.log("타이머가 종료되었습니다.");
    };
  }, []);

  return (
    <>
      <h2>타이머를 시작합니다</h2>
    </>
  );
};

export default Timer; // 외부에서 쓸 수 있게 내보내기