import React from 'react'
interface HeroProps {
    title: string;
    title2: string;
    highlighttitle: string;
    subtitle: string;
    content: string;
}
const SectionName = ({ title, title2, subtitle, content,highlighttitle }: HeroProps) => {
    return (
        <>
            <div className='section-title'>
                <span>{subtitle}</span>
                <h1>{title} <span>{highlighttitle}</span>{title2}</h1>
                <p>{content}</p>
            </div>
        </>
    )
}

export default SectionName