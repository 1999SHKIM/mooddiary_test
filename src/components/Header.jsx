function Header({title, leftChild, rightChild}) {
    return(
        <header className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-slate-200/70 py-5 sm:py-6">
            <div className="flex min-w-0 justify-start">{leftChild}</div>
            <div className="px-2 text-center text-xl font-extrabold tracking-[-0.03em] text-slate-900 sm:px-4 sm:text-2xl">{title}</div>
            <div className="flex min-w-0 justify-end">{rightChild}</div>
        </header>
    );
};

export default Header;
