'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import en from '../i18n/en.json';
import so from '../i18n/so.json';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');
    const [translations, setTranslations] = useState(en);

    useEffect(() => {
        const savedLang = localStorage.getItem('lang') || 'en';
        setLanguage(savedLang);
        setTranslations(savedLang === 'so' ? so : en);
    }, []);

    const changeLanguage = (lang) => {
        setLanguage(lang);
        setTranslations(lang === 'so' ? so : en);
        localStorage.setItem('lang', lang);
    };

    const t = (path) => {
        const keys = path.split('.');
        let value = translations;
        for (const key of keys) {
            if (value[key]) {
                value = value[key];
            } else {
                return path;
            }
        }
        return value;
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
