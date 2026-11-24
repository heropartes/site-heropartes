"use client";

import { useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import { Truck } from "lucide-react";
import { ThumbsUp } from "lucide-react";
import Link from "next/link";
import { openCookiePreferences } from "./cookie-consent";

function RASeal() {
  useEffect(() => {
    if (document.getElementById("ra-embed-verified-seal")) return;
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.id = "ra-embed-verified-seal";
    script.src = "https://s3.amazonaws.com/raichu-beta/ra-verified/bundle.js";
    script.setAttribute("data-id", "Y2RRYlZwRzVLM3FoUmRKVjpoZXJvLXBhcnRlcy1zb2x1Y29lcy1lbXByZWVuZGVkb3Jhcy1sdGRh");
    script.setAttribute("data-target", "ra-verified-seal");
    script.setAttribute("data-model", "compact_1");
    document.getElementById("ra-verified-seal")?.appendChild(script);
  }, []);

  return <div id="ra-verified-seal" />;
}

export function Footer() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Qualidade Garantida",
      desc: "Trabalhamos com peças originais aprovadas pelas montadoras.",
    },
    {
      icon: Truck,
      title: "Entrega Rápida",
      desc: "Logística estruturada para todo o Brasil com agilidade.",
    },
    {
      icon: ThumbsUp,
      title: "Melhor Preço",
      desc: "Negociação direta com fabricantes garantindo o melhor custo.",
    },
  ];
  return (
    <footer className="relative overflow-hidden bg-brand-green-deep">
      <div className="h-2 w-full bg-brand-yellow" />
      <div className="checker-pattern absolute inset-0 opacity-30" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div className="space-y-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} data-reveal="left" className={`reveal-delay-${i} rounded-xl bg-white p-5 shadow-card-soft`}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow/20">
                  <Icon className="h-5 w-5 text-brand-green" strokeWidth={1.6} />
                </div>
                <p className="font-semibold text-foreground">{title}</p>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
        <div className="text-sm text-white/85">
          <p className="font-bold text-brand-yellow">Institucional</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/#sobre" className="transition-colors hover:text-brand-yellow">
                Quem Somos
              </Link>
            </li>
            <li>
              <Link href="/politica-de-privacidade" className="transition-colors hover:text-brand-yellow">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <button type="button" onClick={openCookiePreferences} className="cursor-pointer transition-colors hover:text-brand-yellow">
                Preferências de cookies
              </button>
            </li>
          </ul>
          <p className="mt-6 font-bold text-brand-yellow">Entre em contato</p>
          <p className="mt-2">(11) 93096-0160</p>
          <p>
            <a href="mailto:suporte2@heropartes.com.br" className="transition-colors hover:text-brand-yellow">
              suporte2@heropartes.com.br
            </a>
          </p>
          <p>Seg à Qui - 7h30 às 17h30</p>
          <p>Sex - 7h30 às 16h30</p>
        </div>
        <div className="space-y-6">
          <a
            href="https://catalogo.heropartes.net/solicitar-acesso"
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
            onClick={() => {
              window.gtag?.("event", "click_revendedor", {
                event_category: "resselert_footer_link",
                event_label: "User clicked on -Se torne um Revendedor HERO- footer link",
              });
            }}
          >
            <p className="font-display text-xl font-bold text-white">
              Se torne um <br />
              <span className="text-brand-yellow underline-offset-4 group-hover:underline">Revendedor HERO</span>
            </p>
          </a>
          <div>
            <p className="font-display text-xl font-bold text-white">
              Adquira <span className="text-brand-yellow">peças</span> <br />
              para o seu veículo
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                onClick={
                  () => {
                    window.gtag?.("event", "click_mktplace", {
                      event_category: "btn_mercado_livre_footer",
                      event_label: "User clicked on -Mercado Livre- footer button",
                    });
                  }
                }
                href="https://www.mercadolivre.com.br/loja/hero-partes"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-yellow text-xl"
              >
                <img src="/mercado-livre.svg" alt="logo Mercado Livre" className="w-8" /> 
                
              </a>
              <a
                onClick={
                  () => {
                    window.gtag?.("event", "click_mktplace", {
                      event_category: "btn_shopee_footer",
                      event_label: "User clicked on -Shopee- footer button",
                    });
                  }
                }
                href="https://shopee.com.br/shop/1275302067"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-yellow text-xl"
              >
                <img src="/shopee.svg" alt="logo Shopee" className="w-6" />
              </a>
            </div>
          </div>
          <RASeal />
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Hero Partes. Todos os direitos reservados.
      </div>
    </footer>
  );
}