import { useEffect } from 'react';

const useSEO = (title, description) => {
    useEffect(() => {
        document.title = `${title} | Jishnu G L - Portfolio`;

        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', description || "Jishnu G L - Business Analyst & ITSM Automation Specialist. Streamlining operations and implementing high-efficiency CRM & ITSM systems.");
    }, [title, description]);
};

export default useSEO;
