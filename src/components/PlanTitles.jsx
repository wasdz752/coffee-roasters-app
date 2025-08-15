function PlanTitles() {
    const titles = [
        {
            id: "01",
            content: "Preferences",
            actionType: "DRINK_COFFEE" 
        },
        {
            id: "02",
            content: "Bean Type",
            actionType: "CHANGE_COFFEE" 
        },
        {
            id: "03",
            content: "Quantity",
            actionType: "QUANTITY_COFFEE" 
        },
        {
            id: "04",
            content: "Grind Option",
            actionType: "GRIND_COFFEE" 
        },
        {
            id: "05",
            content: "Deliveries",
            actionType: "DELIVER_COFFEE"
        }
    ];

    const handleTitleClick = (actionType) => {
        const questionElement = document.querySelector(`[data-action-type="${actionType}"]`);
        if (questionElement) {
            questionElement.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="plan-titles-wrapper w-full h-full flex flex-col items-center py-2">
            <div className="plan-titles-inner flex flex-col items-start">
                {titles.map((t) => (
                    <a 
                        key={t.id}
                        className="plan-title px-5 py-5 flex flex-row w-full gap-7 font-[800] text-[#83888f] cursor-pointer hover:text-[#333d4b] text-[18px] transition duration-300 border-b-1 border-[#83888f4f] opacity-70" 
                        style={{fontFamily: "Fraunces"}}
                        onClick={() => handleTitleClick(t.actionType)}
                    >
                        <span className="title_number hover:text-[var(--darkCyan)]">{t.id}</span> 
                        <p className="title_content">{t.content}</p>
                    </a>
                ))}
            </div>
        </div>
    );
}

export default PlanTitles;
