function NavBar() {
    return(
        <>
        <nav className="flex justify-between items-center bg-(--ink) text-(--paper) p-4">
            <div>
                <p>Rodrigo<span>Torres</span></p>
            </div>
            <div className="flex gap-6">
                <a href="#">Serviços</a>
                <a href="#">Sobre</a>
                <a href="#">Processo</a>
            </div>
            <div>
                <button className="font-(--ff-button) font-mono text-(--ink) bg-(--accent) p-2 hover:bg-(--glow)">Falar agora</button>
            </div>
        </nav>
        </>
    )
}

export default NavBar