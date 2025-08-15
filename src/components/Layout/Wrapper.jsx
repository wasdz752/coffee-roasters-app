function Wrapper({children}) {
    return (
        <main className="__wrapper lg:px-20 px-7 h-auto flex flex-col lg:gap-[10rem] gap-[4rem]">
            {children}
        </main>
    )
}

export default Wrapper;