import React from 'react';
import { EditableText, EditableBackground } from '../components/Editable';

const Projects: React.FC = () => {
  return (
    <div className="w-full">
       <EditableBackground
        id="proj_hero_bg"
        defaultImage="https://lh3.googleusercontent.com/aida-public/AB6AXuDRfY5YtJoCQiPIN6_OXfsDtsoNIpVKSOUw_In9huM3EOg4cC-HcxAL7jsq2pHzYZLDDrCAHwErMA60STUeB7SqKn8Zd5Hd0wrruemCozGRPXsh2pTSCg1k6wgOvgqOkL1YOR2S8I7QfXCdS-ngnYDBDLosRjFsp5f9EVlClvaNmkSTd3YpG0mtgeMILiQXFOfWeezIDnbLodH8gemwkg6e9fzI65Zn-1pUCx6p6sHRM7phUZR_dJvmctGHC_dpLSfPv6nfZVS5PCE"
        gradient="linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%), "
        className="w-full bg-cover bg-center bg-no-repeat py-20 px-6"
      >
        <div className="layout-container flex justify-center w-full">
            <div className="max-w-[900px] flex flex-col gap-4 text-center text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl drop-shadow-lg">
                     <EditableText id="proj_hero_title" defaultContent="Çiçek Elektrik <span class='text-primary'>Proje Portföyümüz</span>" />
                </h1>
                <p className="text-gray-200 text-lg font-normal leading-relaxed md:text-xl max-w-2xl mx-auto">
                     <EditableText id="proj_hero_desc" defaultContent="Enerji sektöründe gerçekleştirdiğimiz yenilikçi ve güvenilir projelerimizle geleceği aydınlatıyoruz. Çeşitli alanlardaki uzmanlığımızı keşfedin." />
                </p>
            </div>
        </div>
      </EditableBackground>

      <div className="bg-background-light dark:bg-background-dark py-16 md:py-24">
         <div className="layout-container flex justify-center w-full">
            <div className="w-full max-w-[1280px] px-6">
                
                {/* Category 1 */}
                <div className="mb-20">
                     <h2 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-bold leading-tight mb-8">
                        <EditableText id="proj_cat1_title" defaultContent="Endüstriyel Projeler" />
                     </h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {id: "p1", title: "Otomotiv Yan Sanayi Tesisi", loc: "Bursa, Türkiye", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuACFtOqpp1SOvzB3i-qhECkltShA1pgqJE0LtXXOW00KRFdXokafP-SehKZpnM_UfQDCBqipWOd_vmuzN3FPl6qPLw-eqYF5SN8fHlTtUBQdGIcwVJDTcNPeIGjfXc9e1o0380tgYrg9rW3DQGJ5ONBvXrq-o-sBAFIu97skgJOjFlOotHEupkNhXx2zgiMXqw9crpyor-_07X4cjvnaRSSupD6vcDs4RFB_BpFbaZ83-SDtHbryb8pk8BHqyBZJzLNak8fIYimKMI"},
                            {id: "p2", title: "Veri Merkezi Altyapı Projesi", loc: "Ankara, Türkiye", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAILaoDpoFK_CnGdZsC-pM5zINVNCOPZ4JYCSxSlBLLLHjRLyGQ3DAmnrrUtnx78B8xUl9meN2Wde1GUEYEPKN7708O2mmbDpcKhxRmAYPL4vUjN8ry-wWG1xDEZBUTdAuGyiN5YD-ku9jcuqM4t2TM3ITaef8TYuzwyIcnvpVFf4yosskayydHbCMu54RPdKBSAeMqTIxad0vvB4PpKLTTfNoGWYcmqCBf9WgOz5denQykRJyrQhDvWl5wyW8KOKay9Di1kt0GCk0"},
                            {id: "p3", title: "Kimyasal Üretim Tesisi", loc: "Kocaeli, Türkiye", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoZzHz-IXgnQeYAdcqzCJjLVYkALBtdfK_Qmo02rIEutNy3VzKd9WtjL55joWhfG3OEoK3z1TS0tcZMWoNv1_j6iJcgF4jmjAQc-LcOh7xuI3IpX0Ox7MWlOrO1GXqxUOm78a4wA13W9octvXQ1rvO1ANiCsy9kscrnQZ8N36hTmSSDjqEAqKqUCEtwIAV6EJrv5fByHhlT0fUz9x9OFKQVv54juFSCXUC1H_2RyzcibMLmQ6sR0XCtFnkHyD-qCpuihP56rU9OqU"}
                        ].map(proj => (
                            <div key={proj.id} className="group relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                                <div className="aspect-[4/3] w-full overflow-hidden">
                                     <EditableBackground 
                                        id={`proj_${proj.id}_img`}
                                        defaultImage={proj.img} 
                                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                                    <p className="text-primary text-xs font-bold uppercase mb-1">Endüstriyel</p>
                                    <h4 className="text-white text-xl font-bold mb-1"><EditableText id={`proj_${proj.id}_title`} defaultContent={proj.title} /></h4>
                                    <p className="text-gray-300 text-sm flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm">location_on</span> <EditableText id={`proj_${proj.id}_loc`} defaultContent={proj.loc} />
                                    </p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>

                {/* Category 2 */}
                <div className="mb-20">
                     <h2 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-bold leading-tight mb-8">
                        <EditableText id="proj_cat2_title" defaultContent="Ticari Projeler" />
                     </h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {id: "p4", title: "Finans Merkezi Kuleleri", loc: "İstanbul, Türkiye", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpXUDgyxRMwmP6YT79rB1ktfzqTqJC6TcgS4SxtNJIjpGvMyhKn_kOeHHPcT95ZgvQeuImwYiPFR-8LQRC9q1_rZQ1RoEtT2ZIsbKSZKmY8FRCkMVFzLI5kBM-JXlb0eIyK-FxAZiWzN0qHzg_uPFl1nGhFrbBI-tq0d0tJp1pQvyahDUExOdXTDZ4qTgq7MZ-VOJgMwoUqBQYxDtQu_AX4Y611eMoCMDezi6sL48UzHK5FCvYQKelbmzVtpetKb4AawhGe-JzG9A"},
                            {id: "p5", title: "Otel Kompleksi Elektrik Tesisatı", loc: "Antalya, Türkiye", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiCrZRST1cFogeLYk7fl_gjImV7Vk9rgzZaliAX1Zi5NN4W6CrCMk6rJnAyqLWoWfBFRd1qo-3eQ3vIVuLBSHxGNgZ5N_iG2QAMppole_cJxUVTTt_q1WCEh_7TxCjxroC5kwCYJW4vHK2bmrQW2vKpJdOLvqbgk3_DCgGf89Hj5DHVerC9jHZqcFUsBoDfgNx1O6LNiAYZTKxG4OrdiuaA7gbh9U7lL6L2f3rTEXOHYKLzAgfALre2MaEPGmKL87p89leAjp91xs"},
                            {id: "p6", title: "AVM Aydınlatma ve Güç Sistemleri", loc: "İzmir, Türkiye", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATD_yFb3qZqMT_Ht7PFf6BL1718U8Cunrj_IcKif2PEoOo6dza7OBGfvm21X7NKW2G3FTqMFMvWVESQkVtcsQq1BNkrWdKxzGlLI8FAf78mXPRGgu42tbezYi_K7vrtrjDqwbj1ezH3fHuLDV6d5bJA2gh-ZpAINgC0cFYrOLYGgZj2rzRJ7plVjbJP5oWGXAeyybni0l947Z1eKZi7Nk9URK5DkvcHQd09ewtnTmU_0tS8XdFSlJcqh2xAZMThp0hy2VztsMzDMM"}
                        ].map(proj => (
                            <div key={proj.id} className="group relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                                <div className="aspect-[4/3] w-full overflow-hidden">
                                     <EditableBackground 
                                        id={`proj_${proj.id}_img`}
                                        defaultImage={proj.img} 
                                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                                    <p className="text-primary text-xs font-bold uppercase mb-1">Ticari</p>
                                    <h4 className="text-white text-xl font-bold mb-1"><EditableText id={`proj_${proj.id}_title`} defaultContent={proj.title} /></h4>
                                    <p className="text-gray-300 text-sm flex items-center gap-1">
                                        <span className="material-symbols-outlined text-sm">location_on</span> <EditableText id={`proj_${proj.id}_loc`} defaultContent={proj.loc} />
                                    </p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>

            </div>
         </div>
      </div>
    </div>
  );
};

export default Projects;
