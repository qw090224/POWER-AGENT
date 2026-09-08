'use client';
import {useEffect,useState} from 'react';
const languages=[['zh','中文'],['en','English'],['ro','Română'],['id','Bahasa Indonesia'],['ru','Русский']];
export default function LocaleSwitch(){const [lang,setLang]=useState('zh');useEffect(()=>{const v=localStorage.getItem('chdoi-locale');if(v)setLang(v);},[]);function change(v:string){setLang(v);localStorage.setItem('chdoi-locale',v);document.documentElement.lang=v==='zh'?'zh-CN':v;}return <label className="p-locale"><span>语言</span><select value={lang} onChange={e=>change(e.target.value)} aria-label="语言 / Language">{languages.map(([v,l])=><option value={v} key={v}>{l}</option>)}</select></label>;}
