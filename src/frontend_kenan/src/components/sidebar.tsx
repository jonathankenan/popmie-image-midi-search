
export default function SideBar(){
    return(
    <nav className={'fixed left-0 top-0 z-5 h-screen w-60 bg-[#000000] flex flex-col justify-start items-center'}>
        <h1 className="text-white text-6xl font-[family-name:var(--font-futura)]">Audio Searcher</h1>
            <ul className='text-white text-2xl font-[family-name:var(--font-futura)]'>
                <li>Upload</li>
                <li>halo</li>
                <li>apakabar</li>
                <li>baik</li>
            </ul>
        </nav>
    );
}