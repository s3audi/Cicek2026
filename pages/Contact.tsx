import React from 'react';
import { EditableText } from '../components/Editable';

const Contact: React.FC = () => {
  return (
    <div className="w-full py-16 md:py-24 bg-background-light dark:bg-background-dark">
      <div className="layout-container flex justify-center w-full">
        <div className="w-full max-w-[1280px] px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Form Section */}
          <div className="lg:col-span-2 flex flex-col gap-8 p-8 md:p-10 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-[#dbe0e6] dark:border-gray-700">
             <div className="text-center lg:text-left">
                <h1 className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
                    <EditableText id="contact_badge" defaultContent="İletişim" />
                </h1>
                <h2 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-bold leading-tight mb-4">
                    <EditableText id="contact_title" defaultContent="Projeniz için bize ulaşın" />
                </h2>
                <p className="text-[#617589] dark:text-gray-400 text-lg max-w-2xl mx-auto lg:mx-0">
                    <EditableText id="contact_desc" defaultContent="Projeniz hakkında detaylı bilgi almak, sorularınızı sormak veya bir teklif talep etmek için aşağıdaki formu doldurun. Uzman ekibimiz en kısa sürede sizinle iletişime geçecektir." />
                </p>
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-[#111418] dark:text-gray-200 mb-2" htmlFor="name">Adınız Soyadınız</label>
                    <input className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary text-base placeholder:text-gray-400 dark:placeholder:text-gray-500" id="name" name="name" placeholder="Adınız Soyadınız" type="text"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-[#111418] dark:text-gray-200 mb-2" htmlFor="email">E-posta Adresiniz</label>
                    <input className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary text-base placeholder:text-gray-400 dark:placeholder:text-gray-500" id="email" name="email" placeholder="email@ornek.com" type="email"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-[#111418] dark:text-gray-200 mb-2" htmlFor="phone">Telefon Numaranız</label>
                    <input className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary text-base placeholder:text-gray-400 dark:placeholder:text-gray-500" id="phone" name="phone" placeholder="+90 (XXX) XXX XX XX" type="tel"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-[#111418] dark:text-gray-200 mb-2" htmlFor="subject">Konu</label>
                    <input className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary text-base placeholder:text-gray-400 dark:placeholder:text-gray-500" id="subject" name="subject" placeholder="Proje Desteği, Teklif Talebi vb." type="text"/>
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-[#111418] dark:text-gray-200 mb-2" htmlFor="message">Mesajınız</label>
                    <textarea className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary text-base placeholder:text-gray-400 dark:placeholder:text-gray-500" id="message" name="message" placeholder="Projeniz hakkında detayları, ihtiyaçlarınızı veya sorularınızı buraya yazın..." rows={5}></textarea>
                </div>
                <div className="md:col-span-2">
                    <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 w-full" type="submit">
                        <EditableText id="contact_btn" defaultContent="Mesaj Gönder" />
                    </button>
                </div>
            </form>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-1 flex flex-col gap-8">
             <div className="p-6 md:p-8 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-[#dbe0e6] dark:border-gray-700">
                <h3 className="text-[#111418] dark:text-white text-xl font-bold leading-tight mb-4">Konumumuz</h3>
                <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-gray-300 dark:border-gray-700">
                    <iframe 
                        allowFullScreen 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade" 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.356391494632!2d28.78427957640333!3d41.06013317134372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b537a7f4a2d8b7%3A0x6a0a0d4c1b1c3e0!2sMetal%20%C4%B0%C5%9F%20Sanayi%20Sitesi!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
                        style={{border:0}} 
                        width="100%" 
                        height="100%"
                    />
                </div>
            </div>
            <div className="p-6 md:p-8 rounded-xl bg-white dark:bg-gray-800 shadow-lg border border-[#dbe0e6] dark:border-gray-700">
                <h3 className="text-[#111418] dark:text-white text-xl font-bold leading-tight mb-4">İletişim Bilgileri</h3>
                <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-3 text-[#617589] dark:text-gray-400 text-base">
                        <span className="material-symbols-outlined text-primary mt-0.5 text-lg">location_on</span>
                        <EditableText id="contact_address" tag="span" defaultContent="İkitelli OSB Mahallesi, Metal İş Sanayi Sitesi, 34490 Başakşehir/İstanbul" />
                    </div>
                     <div className="flex items-center gap-3 text-[#617589] dark:text-gray-400 text-base">
                        <span className="material-symbols-outlined text-primary text-lg">phone</span>
                        <EditableText id="contact_phone" tag="span" defaultContent="+90 (212) 555 00 00" />
                    </div>
                     <div className="flex items-center gap-3 text-[#617589] dark:text-gray-400 text-base">
                        <span className="material-symbols-outlined text-primary text-lg">mail</span>
                        <EditableText id="contact_email" tag="span" defaultContent="info@cicekelektrik.net" />
                    </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
