import React from 'react';
import { EditableText, EditableBackground, EditableImage, EditableLink } from '../components/Editable';

const Services: React.FC = () => {
  return (
    <div className="w-full">
       <EditableBackground
        id="serv_hero_bg"
        defaultImage="https://lh3.googleusercontent.com/aida-public/AB6AXuDRfY5YtJoCQiPIN6_OXfsDtsoNIpVKSOUw_In9huM3EOg4cC-HcxAL7jsq2pHzYZLDDrCAHwErMA60STUeB7SqKn8Zd5Hd0wrruemCozGRPXsh2pTSCg1k6wgOvgqOkL1YOR2S8I7QfXCdS-ngnYDBDLosRjFsp5f9EVlClvaNmkSTd3YpG0mtgeMILiQXFOfWeezIDnbLodH8gemwkg6e9fzI65Zn-1pUCx6p6sHRM7phUZR_dJvmctGHC_dpLSfPv6nfZVS5PCE"
        gradient="linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%), "
        className="relative flex min-h-[400px] flex-col items-center justify-center p-8 text-center bg-cover bg-center bg-no-repeat"
      >
        <div className="max-w-[800px] flex flex-col gap-4 animate-fade-in-up">
           <div className="inline-block px-3 py-1 bg-primary/20 border border-primary/30 text-blue-200 text-xs font-bold uppercase tracking-wider rounded-full w-fit mx-auto backdrop-blur-sm">
             <EditableText id="serv_hero_badge" defaultContent="Detaylı Hizmetlerimiz" />
          </div>
          <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl drop-shadow-lg">
             <EditableText id="serv_hero_title" defaultContent="Çiçek Elektrik ile <br/><span class='text-primary'>Kapsamlı Mühendislik Çözümleri</span>" />
          </h1>
          <h2 className="text-gray-200 text-lg font-normal leading-relaxed md:text-xl max-w-2xl mx-auto">
             <EditableText id="serv_hero_desc" defaultContent="Enerji sektöründeki uzmanlığımızla, projelerinize özel, yenilikçi ve güvenilir çözümler sunuyoruz. Her bir hizmetimizi derinlemesine keşfedin." />
          </h2>
        </div>
      </EditableBackground>

      <div className="bg-background-light dark:bg-background-dark py-16 md:py-24">
        <div className="layout-container flex justify-center w-full">
            <div className="w-full max-w-[1280px] px-6 flex flex-col gap-24">
                {/* Service 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-8">
                     <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-primary text-5xl">architecture</span>
                            <h3 className="text-[#111418] dark:text-white text-3xl font-bold leading-tight">
                                <EditableText id="serv_1_title" defaultContent="Proje Çizimi" />
                            </h3>
                        </div>
                        <p className="text-[#617589] dark:text-gray-400 text-lg leading-relaxed">
                             <EditableText id="serv_1_desc" defaultContent="Çiçek Elektrik olarak, her projenin temelini oluşturan elektrik proje çizimlerini büyük bir titizlikle gerçekleştiriyoruz. Modern yazılımlar ve ulusal/uluslararası standartlara uygunluk prensibiyle, tesislerinizin elektrik altyapısını en verimli ve güvenli şekilde tasarlıyoruz." />
                        </p>
                         <EditableLink 
                            id="serv_1_btn_link"
                            defaultHref="/iletisim"
                            className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 w-fit"
                         >
                            <EditableText id="serv_1_btn" defaultContent="Proje Çizimi Teklifi Alın" />
                        </EditableLink>
                    </div>
                    <div className="w-full h-80 lg:h-full bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg">
                        <EditableImage id="serv_1_img" defaultSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuDRfY5YtJoCQiPIN6_OXfsDtsoNIpVKSOUw_In9huM3EOg4cC-HcxAL7jsq2pHzYZLDDrCAHwErMA60STUeB7SqKn8Zd5Hd0wrruemCozGRPXsh2pTSCg1k6wgOvgqOkL1YOR2S8I7QfXCdS-ngnYDBDLosRjFsp5f9EVlClvaNmkSTd3YpG0mtgeMILiQXFOfWeezIDnbLodH8gemwkg6e9fzI65Zn-1pUCx6p6sHRM7phUZR_dJvmctGHC_dpLSfPv6nfZVS5PCE" className="w-full h-full object-cover" alt="Service 1"/>
                    </div>
                </div>

                 {/* Service 2 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-8">
                     <div className="w-full h-80 lg:h-full bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg order-2 lg:order-1">
                        <EditableImage id="serv_2_img" defaultSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuACFtOqpp1SOvzB3i-qhECkltShA1pgqJE0LtXXOW00KRFdXokafP-SehKZpnM_UfQDCBqipWOd_vmuzN3FPl6qPLw-eqYF5SN8fHlTtUBQdGIcwVJDTcNPeIGjfXc9e1o0380tgYrg9rW3DQGJ5ONBvXrq-o-sBAFIu97skgJOjFlOotHEupkNhXx2zgiMXqw9crpyor-_07X4cjvnaRSSupD6vcDs4RFB_BpFbaZ83-SDtHbryb8pk8BHqyBZJzLNak8fIYimKMI" className="w-full h-full object-cover" alt="Service 2"/>
                    </div>
                     <div className="flex flex-col gap-6 order-1 lg:order-2">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-primary text-5xl">lightbulb</span>
                            <h3 className="text-[#111418] dark:text-white text-3xl font-bold leading-tight">
                                <EditableText id="serv_2_title" defaultContent="Danışmanlık" />
                            </h3>
                        </div>
                        <p className="text-[#617589] dark:text-gray-400 text-lg leading-relaxed">
                             <EditableText id="serv_2_desc" defaultContent="Çiçek Elektrik'in danışmanlık hizmetleri, projelerinizin her aşamasında size stratejik rehberlik sunar. Sektördeki derin bilgi birikimimiz ve tecrübemizle, enerji verimliliğinden yasal uyumluluk süreçlerine, maliyet optimizasyonundan en güncel teknolojilerin entegrasyonuna kadar geniş bir yelpazede destek sağlıyoruz." />
                        </p>
                         <EditableLink 
                            id="serv_2_btn_link"
                            defaultHref="/iletisim"
                            className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 w-fit"
                         >
                            <EditableText id="serv_2_btn" defaultContent="Danışmanlık Hizmeti Alın" />
                        </EditableLink>
                    </div>
                </div>

                 {/* Service 3 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-8">
                     <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <span className="material-symbols-outlined text-primary text-5xl">construction</span>
                            <h3 className="text-[#111418] dark:text-white text-3xl font-bold leading-tight">
                                <EditableText id="serv_3_title" defaultContent="Taahhüt" />
                            </h3>
                        </div>
                        <p className="text-[#617589] dark:text-gray-400 text-lg leading-relaxed">
                             <EditableText id="serv_3_desc" defaultContent="Çiçek Elektrik, elektrik taahhüt projelerinde anahtar teslim çözümler sunarak, projenizin başından sonuna kadar tüm süreçleri yönetir. Deneyimli ekibimiz, modern ekipman ve üstün mühendislik bilgisiyle, kurulumdan devreye almaya kadar her aşamada en yüksek kalite standartlarını garanti eder." />
                        </p>
                         <EditableLink 
                            id="serv_3_btn_link"
                            defaultHref="/iletisim"
                            className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30 w-fit"
                         >
                            <EditableText id="serv_3_btn" defaultContent="Taahhüt Hizmetleri İçin İletişime Geçin" />
                        </EditableLink>
                    </div>
                    <div className="w-full h-80 lg:h-full bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg">
                        <EditableImage id="serv_3_img" defaultSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuCpXUDgyxRMwmP6YT79rB1ktfzqTqJC6TcgS4SxtNJIjpGvMyhKn_kOeHHPcT95ZgvQeuImwYiPFR-8LQRC9q1_rZQ1RoEtT2ZIsbKSZKmY8FRCkMVFzLI5kBM-JXlb0eIyK-FxAZiWzN0qHzg_uPFl1nGhFrbBI-tq0d0tJp1pQvyahDUExOdXTDZ4qTgq7MZ-VOJgMwoUqBQYxDtQu_AX4Y611eMoCMDezi6sL48UzHK5FCvYQKelbmzVtpetKb4AawhGe-JzG9A" className="w-full h-full object-cover" alt="Service 3"/>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
