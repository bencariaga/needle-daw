interface LogoProps {
    src: string;
    alt: string;
}

export default function Logo({ src, alt }: LogoProps) {
    return (
        <div className="logo-container">
            <div className="logo-ring" />
            <div className="logo-inner">
                <img src={src} alt={alt} className="logo-img" />
            </div>
        </div>
    );
}
