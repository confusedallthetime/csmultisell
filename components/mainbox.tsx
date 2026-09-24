import SteamLinkBox from "./llinkbox";

type MainBoxProps = {
    content: React.ReactNode;
    topcontent: React.ReactNode;
};

const MainBox = ({ content, topcontent  }: MainBoxProps) => {
    return (
        <main className="h-screen dotted-bg flex flex-col items-center justify-center">
            <div className="h-1/5 w-5/6 flex flex-col items-center justify-center">
                <h1>Welcome</h1>
                {topcontent}
            </div>

            <div className="w-4/5 h-4/6">
                {content}
            </div>
        </main>
    );
};

export default MainBox;