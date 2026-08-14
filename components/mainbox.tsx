import SteamLinkBox from "./llinkbox";

type MainBoxProps = {
    children: React.ReactNode;
};

const MainBox = ({ children }: MainBoxProps) => {
    return (
        <main className="h-screen flex flex-col items-center justify-center">
            <div className="h-1/5">
                <h1>Welcome</h1>
                <p>This is the main content area.</p>
            </div>

            <div className="w-4/5 h-4/6">
                {children}
            </div>
            <SteamLinkBox></SteamLinkBox>
        </main>
    );
};

export default MainBox;