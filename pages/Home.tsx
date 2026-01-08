import React from 'react';
import { EditableText, EditableBackground, EditableLink } from '../components/Editable';
import { EditableSlider } from '../components/EditableSlider';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section with Slider */}
      <div className="relative min-h-[600px] bg-[#101922]">
        <EditableSlider 
            id="home_hero_slider"
            renderSlide={(index, isActive) => {
                const suffix = index === 0 ? '' : `_${index}`;
                return (
                    <EditableBackground
                        id={`home_hero_bg${suffix}`}
                        defaultImage={index === 0 
                            ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDRfY5YtJoCQiPIN6_OXfsDtsoNIpVKSOUw_In9huM3EOg4cC-HcxAL7jsq2pHzYZLDDrCAHwErMA60STUeB7SqKn8Zd5Hd0wrruemCozGRPXsh2pTSCg1k6wgOvgqOkL1YOR2S8I7QfXCdS-ngnYDBDLosRjFsp5f9EVlClvaNmkSTd3YpG0mtgeMILiQXFOfWeezIDnbLodH8gemwkg6e9fzI65Zn-1pUCx6p6sHRM7phUZR_dJvmctGHC_dpLSfPv6nfZVS5PCE"
                            : "https://lh3.googleusercontent.com/aida-public/AB6AXuDGL1yfYk1VK0_85qIxEQb9ZDz1kC6e3e0xiHWSaM_FwBmQFc0CKyHkDn0h8O2-Lo8SYSNrGUryHvnTBzaO8I-oOhALk3BDXx8ehAxII-8Sr-HZ7s4L1LB94vhkuabKggWSy5Wia6nR2DqLpoWbfVwpn86f9TMqgqfbUMcJ_vCDlZI6ZMwEg8P4xiLzwLsqQEX1m4lS-iiLFunR6sAguf8pX1FnThHYxOHMUsW_3ObE6phbhcE7ua2Pa43AGaPWTjas85oFv5WpCbo"
                        }
                        gradient="linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%), "
                        className="relative flex min-h-[600px] h-full flex-col items-center justify-center p-8 text-center bg-cover bg-center bg-no-repeat"
                    >
                        <div className={`max-w-[800px] flex flex-col gap-6 transition-all duration-1000 delay-300 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-block px-3 py-1 bg-primary/20 border border-primary/30 text-blue-200 text-xs font-bold uppercase tracking-wider rounded-full w-fit mx-auto backdrop-blur-sm">
                            <EditableText id={`home_hero_badge${suffix}`} defaultContent="Profesyonel Elektrik Projelendirme" />
                        </div>
                        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl drop-shadow-lg">
                            <EditableText id={`home_hero_title${suffix}`} defaultContent="Geleceği Aydınlatan <br/><span class='text-primary'>Mühendislik Çözümleri</span>" />
                        </h1>
                        <h2 className="text-gray-200 text-lg font-normal leading-relaxed md:text-xl max-w-2xl mx-auto">
                            <EditableText id={`home_hero_desc${suffix}`} defaultContent="Çiçek Elektrik ile güvenilir, sürdürülebilir ve yenilikçi elektrik proje hizmetleri sunuyoruz. Endüstriyel tesislerden konut projelerine kadar uzman çözümler." />
                        </h2>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
                            <EditableLink 
                            id={`home_hero_btn1_link${suffix}`}
                            defaultHref="/hizmetlerimiz"
                            className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30"
                            >
                            <EditableText id={`home_hero_btn1${suffix}`} defaultContent="Hizmetlerimizi İnceleyin" />
                            </EditableLink>
                            <EditableLink 
                            id={`home_hero_btn2_link${suffix}`}
                            defaultHref="/projeler"
                            className="flex items-center justify-center rounded-lg h-12 px-8 bg-white/10 border border-white/20 text-white text-base font-bold backdrop-blur-sm hover:bg-white/20 transition-all"
                            >
                            <EditableText id={`home_hero_btn2${suffix}`} defaultContent="Referanslarımız" />
                            </EditableLink>
                        </div>
                        </div>

                        {/* Bottom Right Description Area */}
                         <div className={`absolute bottom-8 right-8 max-w-xs text-right z-20 hidden md:block transition-all duration-1000 delay-700 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                            <div className="text-white/60 text-xs font-bold tracking-widest mb-2 border-b border-white/20 pb-1 inline-block uppercase">
                                <EditableText id={`home_hero_corner_title${suffix}`} defaultContent="Proje Detayı" />
                            </div>
                            <p className="text-white/90 text-sm font-medium leading-relaxed drop-shadow-md">
                                <EditableText id={`home_hero_corner_desc${suffix}`} defaultContent="Modern mimari ve sürdürülebilir enerji çözümlerinin mükemmel uyumu." />
                            </p>
                        </div>
                    </EditableBackground>
                );
            }}
        />
      </div>

      {/* Stats Section */}
      <div className="bg-white dark:bg-background-dark border-b border-[#f0f2f4] dark:border-gray-800">
        <div className="layout-container flex justify-center w-full">
          <div className="w-full max-w-[1280px] px-6 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { val: "20+", label: "Yıllık Tecrübe", id: "stat1" },
                { val: "500+", label: "Tamamlanan Proje", id: "stat2" },
                { val: "450+", label: "Mutlu Müşteri", id: "stat3" },
                { val: "35", label: "Uzman Personel", id: "stat4" },
              ].map((stat) => (
                <div key={stat.id} className="flex flex-col items-center md:items-start gap-2">
                  <div className="text-primary tracking-tight text-4xl md:text-5xl font-black leading-tight">
                    <EditableText id={`home_${stat.id}_val`} defaultContent={stat.val} />
                  </div>
                  <div className="text-[#617589] dark:text-gray-400 text-sm font-medium uppercase tracking-wide">
                     <EditableText id={`home_${stat.id}_label`} defaultContent={stat.label} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="bg-background-light dark:bg-background-dark py-16 md:py-24">
        <div className="layout-container flex justify-center w-full">
          <div className="w-full max-w-[1280px] px-6 flex flex-col items-center">
            <div className="text-center mb-16 max-w-2xl">
              <h2 className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
                 <EditableText id="home_services_subtitle" defaultContent="Hizmetlerimiz" />
              </h2>
              <h3 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-bold leading-tight mb-4">
                 <EditableText id="home_services_title" defaultContent="Profesyonel Mühendislik Çözümleri" />
              </h3>
              <p className="text-[#617589] dark:text-gray-400 text-lg">
                 <EditableText id="home_services_desc" defaultContent="Sektördeki tecrübemizle sunduğumuz başlıca hizmet alanları ve teknik çözümler." />
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {[
                { icon: "architecture", title: "Proje Çizimi", desc: "Elektrik iç tesisat, kuvvetli ve zayıf akım projelerinin detaylı ve yönetmeliklere uygun çizimi.", id: "srv1" },
                { icon: "lightbulb", title: "Danışmanlık", desc: "Enerji verimliliği, sistem güvenliği ve yasal süreçler konusunda profesyonel danışmanlık.", id: "srv2" },
                { icon: "construction", title: "Taahhüt", desc: "Anahtar teslim elektrik taahhüt işleri, montaj ve devreye alma hizmetleri.", id: "srv3" },
                { icon: "build_circle", title: "Bakım & Onarım", desc: "Tesislerin kesintisiz çalışması için periyodik bakım ve 7/24 arıza onarım desteği.", id: "srv4" },
              ].map((item) => (
                <div key={item.id} className="group flex flex-col gap-4 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800 p-8 shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300">
                  <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-[#111418] dark:text-white text-xl font-bold leading-tight">
                         <EditableText id={`home_${item.id}_title`} defaultContent={item.title} />
                    </h4>
                    <p className="text-[#617589] dark:text-gray-400 text-sm leading-relaxed">
                         <EditableText id={`home_${item.id}_desc`} defaultContent={item.desc} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects Section */}
      <div className="bg-white dark:bg-background-dark py-16 md:py-24">
        <div className="layout-container flex justify-center w-full">
          <div className="w-full max-w-[1280px] px-6">
            <div className="flex justify-between items-end mb-12">
              <div className="flex flex-col gap-2">
                <h2 className="text-primary text-sm font-bold uppercase tracking-widest">
                    <EditableText id="home_proj_subtitle" defaultContent="Projelerimiz" />
                </h2>
                <h3 className="text-[#111418] dark:text-white text-3xl font-bold leading-tight">
                    <EditableText id="home_proj_title" defaultContent="Öne Çıkan Çalışmalar" />
                </h3>
              </div>
              <EditableLink 
                id="home_proj_link_all" 
                defaultHref="/projeler" 
                className="hidden md:flex items-center gap-1 text-primary font-bold text-sm hover:underline"
              >
                <EditableText id="home_proj_link" defaultContent="Tüm Projeleri Gör" /> <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </EditableLink>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpXUDgyxRMwmP6YT79rB1ktfzqTqJC6TcgS4SxtNJIjpGvMyhKn_kOeHHPcT95ZgvQeuImwYiPFR-8LQRC9q1_rZQ1RoEtT2ZIsbKSZKmY8FRCkMVFzLI5kBM-JXlb0eIyK-FxAZiWzN0qHzg_uPFl1nGhFrbBI-tq0d0tJp1pQvyahDUExOdXTDZ4qTgq7MZ-VOJgMwoUqBQYxDtQu_AX4Y611eMoCMDezi6sL48UzHK5FCvYQKelbmzVtpetKb4AawhGe-JzG9A",
                  cat: "Ticari",
                  title: "Finans Merkezi Kuleleri",
                  loc: "İstanbul, Türkiye",
                  id: "proj1"
                },
                {
                   img: "https://lh3.googleusercontent.com/aida-public/AB6AXuACFtOqpp1SOvzB3i-qhECkltShA1pgqJE0LtXXOW00KRFdXokafP-SehKZpnM_UfQDCBqipWOd_vmuzN3FPl6qPLw-eqYF5SN8fHlTtUBQdGIcwVJDTcNPeIGjfXc9e1o0380tgYrg9rW3DQGJ5ONBvXrq-o-sBAFIu97skgJOjFlOotHEupkNhXx2zgiMXqw9crpyor-_07X4cjvnaRSSupD6vcDs4RFB_BpFbaZ83-SDtHbryb8pk8BHqyBZJzLNak8fIYimKMI",
                   cat: "Endüstriyel",
                   title: "Otomotiv Yan Sanayi Tesisi",
                   loc: "Bursa, Türkiye",
                   id: "proj2"
                },
                {
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxdjMy1VZ6MwJQA5pfJ_Lk_UAUlvNOrpBmZObUIHrckH-pG6Z0S35BdMy4PJIy9mPR2PeEzn8JR53XQya3IFPPLL9W32_dIiW2cqMB76o2UskpGaUU3HIT9Ld37f9-paZ8bXhR-YbE_UHnvctPPIruK18j19a1k1QLg6F_ZNkEeE64frZb8Ah3TEdZCOPI_pC9xjYJ-6X4dv8atdHK53Ubq6m4gyJayVjZ371YCyn5lWNO20j7t447xKiAREayaF6VRRpq8H7baU8",
                    cat: "Enerji",
                    title: "Güneş Enerjisi Santrali",
                    loc: "İzmir, Türkiye",
                    id: "proj3"
                }
              ].map((proj) => (
                <div key={proj.id} className="group relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <EditableBackground 
                        id={`home_${proj.id}_img`}
                        defaultImage={proj.img} 
                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                    <p className="text-primary text-xs font-bold uppercase mb-1">
                        <EditableText id={`home_${proj.id}_cat`} defaultContent={proj.cat} />
                    </p>
                    <h4 className="text-white text-xl font-bold mb-1">
                        <EditableText id={`home_${proj.id}_title`} defaultContent={proj.title} />
                    </h4>
                    <p className="text-gray-300 text-sm flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span> 
                      <EditableText id={`home_${proj.id}_loc`} defaultContent={proj.loc} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="md:hidden mt-8 text-center">
              <EditableLink 
                id="home_proj_link_mob" 
                defaultHref="/projeler" 
                className="inline-flex items-center gap-1 text-primary font-bold text-sm border border-primary/20 px-4 py-3 rounded-lg hover:bg-primary/5"
              >
                Tüm Projeleri Gör <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </EditableLink>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full bg-[#111418] text-white py-20 px-6">
        <div className="layout-container flex justify-center w-full">
          <div className="max-w-[1280px] w-full flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex flex-col gap-4 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                 <EditableText id="home_cta_title" defaultContent="Projeniz için profesyonel bir partner mi arıyorsunuz?" />
              </h2>
              <p className="text-gray-400 text-lg">
                 <EditableText id="home_cta_desc" defaultContent="Uzman mühendis kadromuzla size özel çözümler sunmak için hazırız. Hemen iletişime geçin, projenizi birlikte hayata geçirelim." />
              </p>
            </div>
            <div className="flex gap-4 shrink-0">
              <EditableLink 
                id="home_cta_btn_link"
                defaultHref="/iletisim"
                className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20"
              >
                 <EditableText id="home_cta_btn" defaultContent="İletişime Geçin" />
              </EditableLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
