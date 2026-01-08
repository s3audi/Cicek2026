import React from 'react';
import { EditableText, EditableBackground, EditableImage } from '../components/Editable';

const Corporate: React.FC = () => {
  return (
    <div className="w-full">
       <EditableBackground
        id="corp_hero_bg"
        defaultImage="https://lh3.googleusercontent.com/aida-public/AB6AXuDLJ9a1YqqU33VnVwmS4_myfSfvZDedpLhcSe8IJMmaF5F4jBSCijTNKyidOcQAoJjmpkowTMQj_89t2YXMM_zlpeOfz1MyzmhBS_8Hx50H2P93s9hjBZruUHxF-1lAbuD08gDUAohYGKl_5uoin6FMQ6JnFwlW5nJ0kobVlcsoh-O5PrlSNhv5psalxIXtpDIQTWEd6Yi7HIcslqlagksoJk87WFjKe1bcq4iPbm0VR1-hgtLfnVD2MEh-x5_cPtIXGj3iWy9MQy0"
        gradient="linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%), "
        className="relative flex min-h-[600px] flex-col items-center justify-center p-8 text-center bg-cover bg-center bg-no-repeat"
      >
        <div className="max-w-[800px] flex flex-col gap-6 animate-fade-in-up">
          <div className="inline-block px-3 py-1 bg-primary/20 border border-primary/30 text-blue-200 text-xs font-bold uppercase tracking-wider rounded-full w-fit mx-auto backdrop-blur-sm">
             <EditableText id="corp_hero_badge" defaultContent="Çiçek Elektrik Ailesi" />
          </div>
          <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl drop-shadow-lg">
             <EditableText id="corp_hero_title" defaultContent="Şirket Kültürü ve <br/><span class='text-primary'>Kilometre Taşlarımız</span>" />
          </h1>
          <h2 className="text-gray-200 text-lg font-normal leading-relaxed md:text-xl max-w-2xl mx-auto">
             <EditableText id="corp_hero_desc" defaultContent="Değerlerimizle inşa ettiğimiz, başarılarımızla taçlandırdığımız yolculuğumuza yakından bakın. Çiçek Elektrik'in kalbi ve ruhu." />
          </h2>
        </div>
      </EditableBackground>

      {/* Stats - Reused structure but unique IDs for this page if content differs, or remove if redundant. Keeping consistent with provided HTML. */}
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
                    <EditableText id={`corp_${stat.id}_val`} defaultContent={stat.val} />
                  </div>
                  <div className="text-[#617589] dark:text-gray-400 text-sm font-medium uppercase tracking-wide">
                     <EditableText id={`corp_${stat.id}_label`} defaultContent={stat.label} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline / Journey Section */}
      <div className="bg-background-light dark:bg-background-dark py-16 md:py-24">
        <div className="layout-container flex justify-center w-full">
          <div className="w-full max-w-[1280px] px-6 flex flex-col items-center">
            <div className="text-center mb-16 max-w-2xl">
              <h2 className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
                  <EditableText id="corp_timeline_badge" defaultContent="Yolculuğumuz" />
              </h2>
              <h3 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-bold leading-tight mb-4">
                  <EditableText id="corp_timeline_title" defaultContent="Çiçek Elektrik'in Önemli Kilometre Taşları" />
              </h3>
              <p className="text-[#617589] dark:text-gray-400 text-lg">
                  <EditableText id="corp_timeline_desc" defaultContent="Kuruluşumuzdan bu yana her adımda nasıl büyüdüğümüzü ve sektörde fark yarattığımızı keşfedin." />
              </p>
            </div>

            {/* Timeline Item 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center mb-20">
              <div className="relative rounded-xl overflow-hidden shadow-lg aspect-video md:aspect-[4/3]">
                <EditableImage 
                    id="corp_t1_img"
                    defaultSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuDgLISy599sqrox-ZJ97purmLmrCbsR2qX83oUuONl_cRNfsa4771fvpSC0Usg_dTC--dfbzGrKskTouPU582f5VjeXxBjBPA4TXHHuzCCfEqYGJd3ntfSD6aa2jB-nwoXrpGE7kaq3JT0GXQfqIrWvz3j1fFi8fFjVLwS-JxXYlc_wztAOM_2SUFVI-TEXB2cmrbhmV20t2kB216awlT275h_VuEC6LMgRb75r3CnrlEb_mAPOdwoww71NizVpk7PmurqmHO4UW_4"
                    className="w-full h-full object-cover"
                    alt="2004 establishment"
                />
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-primary text-sm font-bold uppercase tracking-widest">
                    <EditableText id="corp_t1_year" defaultContent="2004" />
                </span>
                <h4 className="text-[#111418] dark:text-white text-2xl font-bold leading-tight">
                    <EditableText id="corp_t1_title" defaultContent="Çiçek Elektrik'in Kuruluşu" />
                </h4>
                <p className="text-[#617589] dark:text-gray-400 text-base leading-relaxed">
                    <EditableText id="corp_t1_desc" defaultContent="Elektrik mühendisliği ve projelendirme alanında yenilikçi çözümler sunma vizyonuyla Çiçek Elektrik, İstanbul'da kuruldu. Küçük bir ofiste başlayan serüvenimiz, bugün sektörün önde gelen firmalarından biri olma yolunda ilk adımdı." />
                </p>
              </div>
            </div>

             {/* Timeline Item 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center mb-20">
               <div className="order-first md:order-last relative rounded-xl overflow-hidden shadow-lg aspect-video md:aspect-[4/3]">
                <EditableImage 
                    id="corp_t2_img"
                    defaultSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuDGL1yfYk1VK0_85qIxEQb9ZDz1kC6e3e0xiHWSaM_FwBmQFc0CKyHkDn0h8O2-Lo8SYSNrGUryHvnTBzaO8I-oOhALk3BDXx8ehAxII-8Sr-HZ7s4L1LB94vhkuabKggWSy5Wia6nR2DqLpoWbfVwpn86f9TMqgqfbUMcJ_vCDlZI6ZMwEg8P4xiLzwLsqQEX1m4lS-iiLFunR6sAguf8pX1FnThHYxOHMUsW_3ObE6phbhcE7ua2Pa43AGaPWTjas85oFv5WpCbo"
                    className="w-full h-full object-cover"
                    alt="2008 project"
                />
              </div>
              <div className="flex flex-col gap-4 order-last md:order-first">
                 <span className="text-primary text-sm font-bold uppercase tracking-widest">
                    <EditableText id="corp_t2_year" defaultContent="2008" />
                </span>
                <h4 className="text-[#111418] dark:text-white text-2xl font-bold leading-tight">
                    <EditableText id="corp_t2_title" defaultContent="İlk Büyük Endüstriyel Proje" />
                </h4>
                <p className="text-[#617589] dark:text-gray-400 text-base leading-relaxed">
                    <EditableText id="corp_t2_desc" defaultContent="Büyük ölçekli bir otomotiv üretim tesisinin tüm elektrik altyapı projesini başarıyla tamamlayarak endüstriyel alandaki uzmanlığımızı kanıtladık. Bu proje, şirketimiz için bir dönüm noktası oldu ve referanslarımızı güçlendirdi." />
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center mb-20">
              <div className="relative rounded-xl overflow-hidden shadow-lg aspect-video md:aspect-[4/3]">
                <EditableImage 
                    id="corp_t3_img"
                    defaultSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBu6Co1Gg1KItSGjQpNuuGKZtIeHKvg5zSlQxGcF6OF1RJdJdkUkMxAO4OD4GYwwhWb_AgT77blz71CWgBrg4mtGdmn6x7KIOthdOl0RHOtyGv0ZkH2W_JJVpZEXrBRCdYik6AVccYBi6Y-X8_sjIeKgVzWBZZ5quYb2_27JaMwkiPmJLJPPBc30XUG9KALS_AQQKPYHL9T1chRs3YR2o3m4PEu8c_l6gRAqwSOChbm1el_lFhgf7uHVsO13omA05guMSw28iIvU8U"
                    className="w-full h-full object-cover"
                    alt="2015 award"
                />
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-primary text-sm font-bold uppercase tracking-widest">
                    <EditableText id="corp_t3_year" defaultContent="2015" />
                </span>
                <h4 className="text-[#111418] dark:text-white text-2xl font-bold leading-tight">
                    <EditableText id="corp_t3_title" defaultContent="Sektör Ödülü ve Büyüme" />
                </h4>
                <p className="text-[#617589] dark:text-gray-400 text-base leading-relaxed">
                    <EditableText id="corp_t3_desc" defaultContent="Sektördeki yenilikçi yaklaşımımız ve tamamladığımız projelerle 'Yılın En İyi Elektrik Mühendisliği Firması' ödülüne layık görüldük. Bu dönemde kadromuzu genişleterek daha büyük projelere imza attık ve yeni şubeler açtık." />
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

       {/* Team Section */}
       <div className="bg-white dark:bg-background-dark py-16 md:py-24">
        <div className="layout-container flex justify-center w-full">
            <div className="w-full max-w-[1280px] px-6 flex flex-col items-center">
                 <div className="text-center mb-16 max-w-2xl">
                    <h2 className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
                        <EditableText id="corp_team_subtitle" defaultContent="Ekibimizden" />
                    </h2>
                    <h3 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-bold leading-tight mb-4">
                        <EditableText id="corp_team_title" defaultContent="Çalışanlarımızın Gözünden Çiçek Elektrik" />
                    </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                    {[
                        {
                            name: "Ayşe Yılmaz", role: "Proje Yöneticisi", 
                            quote: "Çiçek Elektrik'te her gün yeni bir şeyler öğreniyor ve kendimi geliştiriyorum. Ekip ruhu ve birbirimize olan desteğimiz harika!", 
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuACJ5JypMD18UsJyzo8ZpEnb4nq7Qz2m2El1JPrWlaGE94tAwJ-HROmbsCcejU6NmCU4mQhTtYxILDBYmqD682IQlMPi-Q0RPTt8Z_Ae98cipUYf0hyfvByDtY1uVQzNJLK2qwhXZ3LH4lcgZyfA_JalnmkJgy512lCyzlXyYrdjo9zFG7J6qJuBFAsl8UA4_7UkP_SUKUWkUHIj2CQRC-7QGzQL1L-M060ufw4ewCQafK1gHqXR2iS7xYMF3x4zx2FtzB3b-l4GGc",
                            id: "m1"
                        },
                        {
                            name: "Can Demir", role: "Baş Mühendis", 
                            quote: "Zorlu projeleri birlikte aşmak, başarıları ekip olarak kutlamak... Çiçek Elektrik'te çalışmak benim için bir tutku.", 
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcH2-hGJzBetxBX2EWwh1OowW4ft4kwoxVlTTx2PuYKbHX0sWCxDrsQj6N3bkSYBotm1Dx1e3ecnfmKtwdHMoU6OYay6t7tlcdFtUWgVxeoXSDXSZPX1zleZzg9P7AVud0w_Nktt5L7P9DSHX-WjScmy9NJt60Ke9X_xDF3CWqK4dWqPCQym5-1N2kuw16o8PxE7H05lQTrPUwAhag3int0Gb4MFmxpur4I3DEajhe2KUbBpwh1Z1f2oG_BIfjgh-ddvoB_Pgnxq8",
                            id: "m2"
                        },
                        {
                            name: "Elif Korkmaz", role: "Ar-Ge Mühendisi", 
                            quote: "Şirketimizin yenilikçi ruhu sayesinde sürekli yeni teknolojilerle tanışıyorum. Burası sadece bir iş yeri değil, aynı zamanda bir öğrenme merkezi.", 
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOqH7yJbwK6Y2oXnlMFJ7oYMxJFMDmkGgMfSRdExoBtDG6d7jO4MsvveVQL8QOT8zllyRI-mg8nVLtzr4XoMNLWxcAPX8PZrRPDOKMpkFvq9d-bnoYr6ZePy-DxtE9LqHQ-NzbIL2KYMx01QlCsEiqID5IvHyxSbChZicrRnH_gc_VJmPmp2cDlb1ohxmtVz6Ac4qPS3vc1_Co81cGqoXNjHRHC6dS-fidwDxkBffRajCseXpYk5EuxqdNdIeyVD-9fVk-LKRZgDk",
                            id: "m3"
                        }
                    ].map((member) => (
                        <div key={member.id} className="flex flex-col gap-6 rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-background-light dark:bg-gray-800 p-8 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="size-16 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700">
                                    <EditableImage id={`corp_${member.id}_img`} defaultSrc={member.img} className="w-full h-full object-cover" alt={member.name} />
                                </div>
                                <div>
                                    <p className="text-[#111418] dark:text-white text-lg font-bold"><EditableText id={`corp_${member.id}_name`} defaultContent={member.name} /></p>
                                    <p className="text-primary text-sm font-medium"><EditableText id={`corp_${member.id}_role`} defaultContent={member.role} /></p>
                                </div>
                            </div>
                            <p className="text-[#617589] dark:text-gray-400 text-base leading-relaxed">"<EditableText id={`corp_${member.id}_quote`} defaultContent={member.quote} />"</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
       </div>

    </div>
  );
};

export default Corporate;
