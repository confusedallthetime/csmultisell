import React from "react";

const MainBox: React.FC = () => {
  return (
    <main className = "h-screen flex flex-col items-center justify-center">
      <div className="h-1/5">
        <h1>Welcome</h1>
        <p>This is the main content area.</p>
      </div>
      <div className= "overflow-y-scroll w-4/5 h-4/6">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum. Sed at ligula a nunc efficitur bibendum.</p>  
      </div>
    </main>
  );
};

export default MainBox;
