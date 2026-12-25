import portrait from "../portrait.asset.json";
import { SpotifyPreview } from "@/components/SpotifyPreview";
import { createFileRoute } from "@tanstack/react-router";
import repairCSS from "../styles/import-repairs.css?raw";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{"title": "OhMayOhMy \u2013 Brand Design & Art Direction"}, {"name": "description", "content": "May Souza, multidisciplinary designer in Barcelona working across brand, graphic and web design."}, {"property": "og:title", "content": "OhMayOhMy \u2013 Brand Design & Art Direction"}, {"property": "og:description", "content": "May Souza, multidisciplinary designer in Barcelona working across brand, graphic and web design."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "lang": "pt-PT" }, body: { "className": "home wp-singular page-template page-template-elementor_header_footer page page-id-7 wp-embed-responsive wp-theme-hello-elementor qi-addons-for-elementor-premium-1.6.1 qodef-qi--no-touch qi-addons-for-elementor-1.11.2 hello-elementor-default elementor-default elementor-template-full-width elementor-kit-6 elementor-page elementor-page-7 e--ua-blink e--ua-chrome e--ua-webkit", "data-elementor-device-mode": "desktop", "data-rsssl": "1" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <style>{repairCSS}</style>
      <a className={"screen-reader-text [&:focus]:left-[5px]"} href="#content">Pular para o conteúdo</a>
      <ImportedHeader />
      <div id="content" className="elementor elementor-7" data-elementor-id="7">
        <div className="elementor-element elementor-element-caa5ea3 e-con-full e-flex e-con e-parent e-lazyloaded [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
          <div className="elementor-element elementor-element-0df0573 elementor-widget elementor-widget-heading relative text-justify [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [@media(max-width:767px)]:text-justify">
            <div className="elementor-widget-container">
              <h2 className="elementor-heading-title elementor-size-default [-webkit-text-stroke-color:rgb(0,0,0)]">May is a multidisciplinary designer based in Barcelona. She has experience with brand, graphic and web design, following brand guidelines  and also establishing them if needed. Her areas of expertise are music, tourism and Food &amp; Beverages. Favorite colors are <span style={{ color: "rgb(208, 49, 45)" }}>red</span> and <span style={{ color: "rgb(0, 71, 171)" }}>cobalt blue</span>, her favorite design tools are Illustrator, Photoshop and Figma, brand development is her preferred design segment and her username everywhere comes from the song <SpotifyPreview href="https://open.spotify.com/track/6jgkEbmQ2F2onEqsEhiliL?si=f4f20341eae34f12" style={{ color: "#ffffff" }}><i><u>My Kind of Woman by Mac Demarco.</u></i></SpotifyPreview></h2>
            </div>
          </div>
        </div>
      </div>
      <ImportedFooterHIOHMAYOHMYCOM />
      <span className="elementor-screen-only" id="elementor-device-mode" />
      <svg style={{ display: "none" }} />
    </>
  );
}

function ImportedHeader() {
  return (
    <header className="elementor elementor-51 elementor-location-header" data-elementor-id="51">
      <div className="elementor-element elementor-element-f80efcc e-con-full e-flex e-con e-parent e-lazyloaded [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
        <div className="elementor-element elementor-element-6a5d9e3 e-con-full e-flex e-con [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
          <div className="elementor-element elementor-element-bf700f5 e-con-full e-flex e-con [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
            <div className="elementor-element elementor-element-64c1915 elementor-widget elementor-widget-button relative [align-self:var(--align-self)] [min-width:0px] [order:var(--order)]">
              <div className="elementor-widget-container">
                <div>
                  <a className="elementor-button elementor-size-sm text-center [fill:rgb(255,255,255)]" href="/work">
                    <span className="elementor-button-content-wrapper flex-row gap-[5px] justify-center">
                      <span className="elementor-button-text">Work</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="elementor-element elementor-element-45a8a6b elementor-align-right elementor-widget elementor-widget-button relative text-right [align-self:var(--align-self)] [min-width:0px] [order:var(--order)]">
              <div className="elementor-widget-container">
                <div>
                  <a className="elementor-button elementor-size-sm text-center [fill:rgb(255,255,255)]" href="mailto:hi@ohmayohmy.com">
                    <span className="elementor-button-content-wrapper flex-row gap-[5px] justify-center">
                      <span className="elementor-button-text">Contact</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="elementor-element elementor-element-cefeaab e-con-full e-flex e-con [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
          <div className="elementor-element elementor-element-a5acda0 e-con-full e-flex e-con [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
            <div className="elementor-element elementor-element-5952d6c0 elementor-widget relative [align-self:var(--align-self)] [min-width:0px] [order:var(--order)]">
              <div className="elementor-widget-container">
                <div className="qodef-shortcode qodef-m qodef-qi-text-marquee relative align-top [overflow:hidden] [width:100%]">
                  <div className="qodef-m-content whitespace-nowrap [overflow:hidden]">
                    <div className="qodef-m-text items-baseline [animation:50s_linear_0s_infinite_normal_none_running_qode-move-horizontal-normal-text-marquee]"><span className="qodef-m-text-item elementor-repeater-item-cbdc0b5">graphic design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-f214712">brand design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-28120a2">web design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-3f423bc">illustration</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-a145649">graphic design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-ee3e545">brand design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-fc7addf">web design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-fa96d2d">illustration</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span></div>
                    <div className="qodef-m-text qodef-text--copy items-baseline absolute will-change-transform [animation:50s_linear_0s_infinite_normal_none_running_qode-move-horizontal-normal-text-marquee-copy] [backface-visibility:hidden] [left:0px] [top:0px]"><span className="qodef-m-text-item elementor-repeater-item-cbdc0b5">graphic design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-f214712">brand design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-28120a2">web design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-3f423bc">illustration</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-a145649">graphic design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-ee3e545">brand design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-fc7addf">web design</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span><span className="qodef-m-text-item elementor-repeater-item-fa96d2d">illustration</span><span className="qodef-e-icon-holder items-center self-center">{"\n\t"}<svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 6.59 6.59"><defs /><g id="Layer_2-2"><path className="[fill:rgb(242,240,240)]" d="M3.3,0h0c.27,1.7,1.6,3.03,3.3,3.3h0,0c-1.7.27-3.03,1.6-3.3,3.3h0s0,0,0,0C3.03,4.89,1.7,3.56,0,3.3h0,0C1.7,3.03,3.03,1.7,3.3,0h0Z" /></g></svg></span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="elementor-element elementor-element-11d8fef e-con-full e-flex e-con e-parent e-lazyloaded [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
        <div className="elementor-element elementor-element-273a9ee e-con-full e-flex e-con [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
          <div className="elementor-element elementor-element-c3b1500 elementor-widget__width-initial elementor-widget elementor-widget-image relative text-center [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [width:var(--container-widget-width,265.818%)]">
            <div className="elementor-widget-container">
              <img className="align-middle [max-width:100%] [@media(max-width:767px)]:[max-width:100%]" fetchPriority="high" width="800" height="366" src="/site-assets/fca978a189e1cdc6.webp" alt="" srcSet="/site-assets/fca978a189e1cdc6.webp 1024w, /site-assets/4df08929ab6b03f0.webp 300w, /site-assets/faeb772d92580e0a.webp 768w, /site-assets/d5258a0b93e16b4c.webp 1536w, /site-assets/3d1d759c51b639c0.webp 1920w" sizes="(max-width: 800px) 100vw, 800px" />
            </div>
          </div>
        </div>
        <div className="elementor-element elementor-element-4765f70 e-con-full e-flex e-con [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]">
          <div className="elementor-element elementor-element-0576b19 elementor-widget elementor-widget-image relative text-center [align-self:var(--align-self)] [min-width:0px] [order:var(--order)]">
            <div className="elementor-widget-container">
              <img className="align-middle [max-width:100%]" width="800" height="800" src={portrait.url} alt="" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImportedFooterHIOHMAYOHMYCOM() {
  return (
    <footer className="elementor elementor-72 elementor-location-footer" data-elementor-id="72">
      <div className="elementor-element elementor-element-4799985 e-con-full e-flex e-con e-parent e-lazyloaded [align-self:var(--align-self)] [min-width:0px] [order:var(--order)] [overflow:var(--overflow)]" id="footer">
        <div className="elementor-element elementor-element-0a56042 elementor-widget elementor-widget-heading relative [align-self:var(--align-self)] [min-width:0px] [order:var(--order)]">
          <div className="elementor-widget-container">
            <h2 className="elementor-heading-title elementor-size-default">
              <a href="mailto:hi@ohmayohmy.com" rel="noopener noreferrer" target="_blank">HI@OHMAYOHMY.COM</a>
            </h2>
          </div>
        </div>
        <div className="elementor-element elementor-element-748ad8b e-grid-align-mobile-right elementor-shape-rounded elementor-grid-0 e-grid-align-center elementor-widget elementor-widget-social-icons relative [align-self:var(--align-self)] [min-width:0px] [order:var(--order)]">
          <div className="elementor-widget-container">
            <div className="elementor-grid [column-gap:var(--grid-column-gap,5px)] [grid-template-columns:var(--grid-template-columns)] [justify-content:var(--justify-content,center)] [justify-items:var(--justify-content,center)] [row-gap:var(--grid-row-gap,5px)] [width:100%] [word-spacing:var(--grid-column-gap)]" role="list"><span className="elementor-grid-item [min-width:0px] [word-break:break-word]" role="listitem">{"\n\t\t\t\t\t"}<a className="elementor-icon elementor-social-icon elementor-social-icon-instagram items-center justify-center text-center [width:calc(var(--icon-size,25px)_+_2_*_var(--icon-padding,.5em))]" href="https://www.instagram.com/ohmayohmy/" target="_blank">{"\n\t\t\t\t\t\t"}<span className="elementor-screen-only">Instagram</span>{"\n\t\t\t\t\t\t"}<svg className="e-font-icon-svg" aria-hidden="true" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>{"\t\t\t\t\t"}</a>{"\n\t\t\t\t"}</span><span className="elementor-grid-item [min-width:0px] [word-break:break-word]" role="listitem">{"\n\t\t\t\t\t"}<a className="elementor-icon elementor-social-icon elementor-social-icon-linkedin items-center justify-center text-center [width:calc(var(--icon-size,25px)_+_2_*_var(--icon-padding,.5em))]" href="https://www.linkedin.com/in/mayfsouza/" target="_blank">{"\n\t\t\t\t\t\t"}<span className="elementor-screen-only">Linkedin</span>{"\n\t\t\t\t\t\t"}<svg className="e-font-icon-svg" aria-hidden="true" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" /></svg>{"\t\t\t\t\t"}</a>{"\n\t\t\t\t"}</span></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
