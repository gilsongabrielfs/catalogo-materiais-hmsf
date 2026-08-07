"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Search, Package, X, Check, Sun, Moon, Lock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useTheme } from "next-themes"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import SplashScreen from "@/components/splash-screen"
import BackToTopButton from "@/components/back-to-top-button"

// Função auxiliar para remover acentos e converter para minúsculas
const normalizeString = (str: string) => {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
}

// Função auxiliar para parsear as strings de item
const parseItemString = (itemString: string, category: string) => {
  const match = itemString.match(/^(\d+)\s*(.*)/)
  if (match) {
    const codigo = match[1]
    const descricao = match[2].trim()
    return {
      codigo,
      descricao,
      imagem: "/placeholder.svg?height=200&width=200", // Placeholder padrão
      categoria: category,
    }
  }
  return null
}

const almoxarifadoItems = [
  {
    codigo: "11872",
    descricao: "Enforca gato (abraçadeira) 100x2,5",
    imagem: "https://vkparafusos.b2plus.com.br/uploads/produtos/medio/2023/06/abracadeira-100-x-2-5-1vonder.webp",
  },
  {
    codigo: "1437",
    descricao: "Acrílico de parede A4",
    imagem: "https://cdn.awsli.com.br/800x800/400/400849/produto/14461803/f44325178e.jpg",
  },
  {
    codigo: "1157",
    descricao: "Adesivo controle de dieta",
    imagem: "/imagem/adesivo-controle-de-dieta.jpeg",
  },
  {
    codigo: "4456",
    descricao: "Adesivo rótulo de soro",
    imagem: "/imagem/rotulo-de-soro.jpeg",
  },
  {
    codigo: "1171",
    descricao: "Adesivo período de troca (6,5 x 4,5 cm)",
    imagem: "/imagem/adesivo-periodo-de-troca.jpeg",
  },
  {
    codigo: "1160",
    descricao: "Adesivo controle estabilidade de medicamentos (6 x 2,5 cm)",
    imagem: "/imagem/adesivo-estab-medicamento.jpeg",
  },
  {
    codigo: "5222",
    descricao: "Adesivo de dieta industrializada",
    imagem: "/imagem/adesivo-dieta-5222.jpeg",
  },
  {
    codigo: "1164",
    descricao: "Adesivo de identificação acesso venoso periférico",
    imagem: "/imagem/adesivo-acesso-venoso.jpeg",
  },
  {
    codigo: "1167",
    descricao: "Adesivo de identificação de dieta",
    imagem: "/imagem/adesivo-eti-dieta-1167.jpeg",
  },
  {
    codigo: "1163",
    descricao: "Adesivo DM",
    imagem: "/imagem/adesivo-dm.jpeg",
  },
  {
    codigo: "5753",
    descricao: "Adesivo dormonid",
    imagem: "/imagem/dormonid-5753.jpeg",
  },
  {
    codigo: "5247",
    descricao: "Adesivo fentanil",
    imagem: "/imagem/fentanil-5247.jpeg",
  },
  {
    codigo: "1165",
    descricao: "Adesivo HAS",
    imagem: "/imagem/adesivo-has1.jpeg",
  },
  {
    codigo: "5798",
    descricao: "Adesivo hidratação 5x3 preto",
    imagem: "/imagem/adesivo-hidratacao-3x5.jpeg",
  },
  {
    codigo: "5769",
    descricao: "Adesivo hidratação de medicação 13x5 preto",
    imagem: "/imagem/adesivo-hidratacao-medicacao.jpeg",
  },
  {
    codigo: "5221",
    descricao: "Adesivo Medicamento Alto Risco",
    imagem: "/imagem/adesivo-alto-risco.jpeg",
  },
  {
    codigo: "1155",
    descricao: "Adesivo Alergia",
    imagem: "/imagem/adesivo-alergia1.jpeg",
  },
  {
    codigo: "1169",
    descricao: "Adesivo LPP",
    imagem: "/imagem/adesivo-lpp1.jpeg",
  },
  {
    codigo: "14013",
    descricao: "Adesivo medicamento alta vigilância",
    imagem: "/imagem/adsivo-med-alta-vigilancia.jpeg",
  },
  {
    codigo: "5235",
    descricao: "Adesivo nipride",
    imagem: "/imagem/nipride-5235.jpeg",
  },
  {
    codigo: "5728",
    descricao: "Adesivo noradrenalina 5x3 laranja",
    imagem: "/imagem/adesivo-noradrenalina-5728.jpeg",
  },
  {
    codigo: "1172",
    descricao: "Adesivo queda",
    imagem: "/imagem/adesivo-queda.jpeg",
  },
  {
    codigo: "1173",
    descricao: "Adesivo soluções",
    imagem: "/imagem/solucoes-1173.jpeg",
  },
  {
    codigo: "1154",
    descricao: "Adesivo administração de medicação",
    imagem: "/imagem/adesivo-adm-medicacao.jpeg",
  },
  {
    codigo: "5767",
    descricao: "Adesivo dopamina",
    imagem: "/imagem/adesivo-dopamina-5767.jpeg",
  },
  {
    codigo: "21968",
    descricao: "Adesivo medicamento controlado",
    imagem: "/imagem/adesivo-controlado.jpeg",
  },
  {
    codigo: "3440",
    descricao: "Aplicador sufic (ALMOTOLIA)",
    imagem:
      "https://cdn.awsli.com.br/2500x2500/2245/2245680/produto/313655760/photoroom_20240806_151340-8hcxkbz04b.PNG",
  },
  {
    codigo: "4388",
    descricao: "Apontador",
    imagem: "https://images.tcdn.com.br/img/img_prod/1226139/apontador_escolar_jumbo_cis_230_19_9400_1261_1_dd42a82441f8178651580f8dd5cd860c.jpg",
  },
  {
    codigo: "1176",
    descricao: "Bateria 9V",
    imagem:
      "https://eletronicasantana.vteximg.com.br/arquivos/ids/109753-1000-1000/Bateria-Alcalina-9v-82158-Elgin-0.jpg?v=638369538382100000",
  },
  {
    codigo: "2780",
    descricao: "Bateria lithium (CR. 2032)",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/625353/bateria_botao_de_litio_cr2032_cartela_c_5_elgin_48_2_fbb1f2bba5a2a62222703eb3ca977917.jpg",
  },
  {
    codigo: "20911",
    descricao: "Bateria A27 12v (controle de portão)",
    imagem:
      "https://cdn.awsli.com.br/300x300/2681/2681365/produto/242526971/bateria-a23-12v-green-c7e063cf-zvjjryrdr8.jpg",
  },
  {
    codigo: "16887",
    descricao: "Bloco comanda alta hospitalar com 100 folhas 10x15 cm",
    imagem: "/imagem/alta-hospitalar.jpeg",
  },
  {
    codigo: "1178",
    descricao: "Bloco de nota adesiva",
    imagem:
      "https://acdn-us.mitiendanube.com/stores/002/310/727/products/ef1df3762b56d353011ce26295eb43dd-89fc2e35837e490d2d16656327374811-1024-1024.png",
  },
  {
    codigo: "3602",
    descricao: "Bloco de nota adesiva pequeno",
    imagem: "https://cdn.awsli.com.br/1808/1808963/produto/189424519/4b592dfd0b.jpg",
  },
  {
    codigo: "4705",
    descricao: "Bloco de receituário azul tipo B",
    imagem: "/imagem/bloco-azul.jpeg",
  },
  {
    codigo: "1180",
    descricao: "Bloco de receituário médico",
    imagem: "/imagem/receituario-medico.jpeg",
  },
  {
    codigo: "1181",
    descricao: "Bloco de recibo (3 vias)",
    imagem: "/imagem/recibo-3-vias.jpeg",
  },
  {
    codigo: "1179",
    descricao: "Bloco receituário de controle especial",
    imagem: "/imagem/receituario-controle-especial.jpeg",
  },
  {
    codigo: "1184",
    descricao: "Bobina térmica 57x30 (amarela)",
    imagem:
      "https://static.wixstatic.com/media/cda9e0_4d13048c3b6247d6a723d493259b055b~mv2.png/v1/fill/w_980,h_980,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/cda9e0_4d13048c3b6247d6a723d493259b055b~mv2.png",
  },
  {
    codigo: "1185",
    descricao: "Bobina térmica 57x30",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/11935.webp",
  },
  {
    codigo: "1186",
    descricao: "Bobina térmica 57x40 (amarela)",
    imagem: "https://mjgdistribuidora.com.br/wp-content/uploads/2017/04/BOBINA-TERMICA-AMARELA-57MM-1-1.jpg",
  },
  {
    codigo: "16901",
    descricao: "Bobina térmica 80x40",
    imagem: "https://cdn.iset.io/assets/48768/produtos/473/bobina-80x40-2.png",
  },
  {
    codigo: "6732",
    descricao: "Bobina transparente 3x10 inviolável/fracionamento",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1028189/bobina_para_unitarizacao_transparente_5_x_8_cm_c_fita_inv_e_serrilha_no_fundo_10_000_unds_257_3_c7c459f2b47e1f31d6e249e9149d83d8.jpg",
  },
  {
    codigo: "1188",
    descricao: "Borracha branca",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb3FFamYyrMBQ63H1oE87yUTS4S8q_0QArhw&s",
  },
  {
    codigo: "1190",
    descricao: "Borrifador 500 ml",
    imagem: "https://cdn.awsli.com.br/600x450/1224/1224967/produto/6102543371fc5a8206.jpg",
  },
  {
    codigo: "6104",
    descricao: "Cadeado 20mm",
    imagem: "https://sertao.vtexassets.com/arquivos/ids/205220/cadeado-em-latao-20mm-pado.jpg?v=638847431355770000",
  },
  {
    codigo: "5383",
    descricao: "Cadeado 30 mm",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH257C5AWkSS3EFaebrp4tn0QOXNvK6KXUQA&s",
  },
  {
    codigo: "5364",
    descricao: "Cadeado 40 mm",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYya41Ppbz3iMyePuT9eSj27fybs7utuW7NA&s",
  },
  {
    codigo: "1193",
    descricao: "Caderno pequeno 96 folhas",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/639335/caderno_brochura_1_4_d_96_folhas_tilibra_868_1_1b4d6e4e80c4b2bcd441914bbf0f56ca.jpeg",
  },
  {
    codigo: "1191",
    descricao: "Caderno grande 96 folhas",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1044754/caderno_brochurao_96_folhas_s_pauta_25569_1_753876ea584a38d399031d0e6a2cdf66.jpeg",
  },
  {
    codigo: "1194",
    descricao: "Caixa arquivo",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1042630/caixa_arquivo_morto_oficio_polidello_azul_dello_188643_1_74f4855458f9fab71bbec623176948f9.jpg",
  },
  {
    codigo: "1197",
    descricao: "Calculadora grande",
    imagem: "https://cdn.awsli.com.br/1759/1759821/produto/238635143e467daf012.jpg",
  },
  {
    codigo: "1200",
    descricao: "Caneta para tecido (azul)",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1234241/caneta_para_tecido_acrilpen_azul_turquesa_acrilex_233512_1_bf93f5e976562205acf8e0b7008be811.png",
  },
  {
    codigo: "1201",
    descricao: "Caneta para tecido (preta)",
    imagem: "https://cdn.awsli.com.br/2500x2500/941/941759/produto/124093461c4f91c7234.jpg",
  },
  {
    codigo: "19028",
    descricao: "Caneta permanente azul",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/847608/caneta_permanente_recarregavel_azul_1100_p_pilot_7665_1_f9cbe4f15220754910c9660c7ceb1647.jpg",
  },
  {
    codigo: "1199",
    descricao: "Caneta azul",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1LryRzjTWdFAMIxc-I5bnpPqH7vkn4mVuhg&s",
  },
  {
    codigo: "1202",
    descricao: "Caneta preta",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyxrvuN4Xw33Z7h4DQ_WvBASmDCb2lcHYgSw&s",
  },
  {
    codigo: "1203",
    descricao: "Caneta vermelha",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1140357/caneta_esferografica_bic_cristal_dura_mais_vermelha_ponta_media_de_1_0mm_2623_1_748bf9e563b1279897f206403b06bf5b.jpg",
  },
  {
    codigo: "1204",
    descricao: "Capa prontuário",
    imagem: "/imagem/prontuario.jpeg",
  },
  {
    codigo: "1206",
    descricao: "Clips 2/0",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ88FmsXV-Hp9nyX13nHOZh6_0YVqyC76zRQw&s",
  },
  {
    codigo: "1205",
    descricao: "Clips 3/0",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/00374.webp",
  },
  {
    codigo: "1207",
    descricao: "Clips 4/0",
    imagem:
      "https://casanarciso.cdn.magazord.com.br/img/2022/05/produto/365/clips-n-4-caixa-grande.jpg?ims=fit-in/800x800/filters:fill(white)",
  },
  {
    codigo: "1208",
    descricao: "Clips 6/0",
    imagem:
      "https://casanarciso.cdn.magazord.com.br/img/2022/05/produto/381/clip-n-6-linha-leve-220-un.jpg?ims=fit-in/800x800/filters:fill(white)",
  },
  {
    codigo: "1209",
    descricao: "Clips 8/0",
    imagem:
      "https://casanarciso.cdn.magazord.com.br/img/2022/05/produto/384/clps-n-8-linha-leve-170-un.jpg?ims=fit-in/800x800/filters:fill(white)",
  },
  {
    codigo: "4770",
    descricao: "Cola bastão",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1226139/cola_bastao_40g_acrilex_02740_2227_1_1d7aacdc92ca0cd1bad17ccbbe6da4a2.jpg",
  },
  {
    codigo: "2568",
    descricao: "Cola branca 1kg",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR7kgW00GfAGnRBZ_tEk4aQe_GrXwm7KR0ZA&s",
  },
  {
    codigo: "1211",
    descricao: "Cola branca pequena",
    imagem:
      "https://www.reynalpapeis.com.br/image/cache/data/eftr/Img_ftr_rp_2135304-1160x1160.JPG?version=20240523060318",
  },
  {
    codigo: "6566",
    descricao: "Cola super bonder",
    imagem: "https://drogal.vtexassets.com/arquivos/ids/193575/58002.jpg?v=638394758287230000",
  },
  {
    codigo: "2810",
    descricao: "Cola tekbond 100g",
    imagem: "https://cdn.awsli.com.br/600x700/1054/1054957/produto/222080772/adesivo-instanta-iolgzn19zn.png",
  },
  {
    codigo: "1213",
    descricao: "Corretivo fita",
    imagem: "https://cdn.vnda.com.br/schuster/2024/03/20/15_41_03_560_15_3_5_570_cadastro2012.jpg?v=1710960066",
  },
  {
    codigo: "1214",
    descricao: "Corretivo líquido",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ533Hto1uDjHgZwNB9OfnLkNgZyoppV0y29w&s",
  },
  {
    codigo: "19185",
    descricao: "Dosador oral 10ml",
    imagem:
      "https://loja.descarpack.com.br/media/catalog/product/d/o/dosador-oral-10-ml-descarpack-0710401-2_1.jpg?auto=webp&format=pjpg&fit=cover",
  },
  {
    codigo: "19186",
    descricao: "Dosador oral 3 ml",
    imagem:
      "https://loja.descarpack.com.br/media/catalog/product/d/o/dosador-oral-3-ml-descarpack-0710201-2_1.jpg?auto=webp&format=pjpg&fit=cover",
  },
  {
    codigo: "6373",
    descricao: "Envelope 24x34 (papel A4)",
    imagem: "https://papelariatributaria.agilecdn.com.br/84487-1_1.jpg?v=366-1576956894",
  },
  {
    codigo: "1289",
    descricao: "Envelope memorial 26x36",
    imagem: "/imagem/envelope-memorial.jpeg",
  },
  {
    codigo: "1290",
    descricao: "Estilete",
    imagem:
      "https://daxonart8aj4m.cloudfront.net/Custom/Content/Products/27/17/27179_49366-estilete-largo-18-mm-corpo-em-plstico-nove54_m2_638657010465755207.webp",
  },
  {
    codigo: "13869",
    descricao: "Etiqueta 100x50",
    imagem: "https://www.omegaetiquetas.com.br/wp-content/uploads/2024/02/etiqueta-10x5-dlc0imvpg3.png",
  },
  {
    codigo: "19335",
    descricao: "Etiqueta 24x14 branca 3 colunas",
    imagem:
      "https://www.aartgraf.com.br/media/catalog/product/cache/1/image/1028x1028/eb8d37da8cd435603d2090a66a95cf8c/e/t/etiqueta_34x23_mm_couche_1.jpg",
  },
  {
    codigo: "1292",
    descricao: "Etiqueta 33x22 (c/3600) vermelha",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6it3ih4gKMS3xkU-_GjzwQjZHWhrZTumAHw&s",
  },
  {
    codigo: "1291",
    descricao: "Etiqueta 33x22 branca",
    imagem:
      "https://a-static.mlcdn.com.br/800x560/rolo-etiqueta-termica-33x22-mm-3-colunas-branca-linervix/oliststore/mglgdg57heazci3d/9467f58acd503619631b2fd22446c769.jpeg",
  },
  {
    codigo: "1296",
    descricao: "Etiqueta 70x25 mm-30mts",
    imagem: "https://e-pratica.com.br/etiquetas/wp-content/uploads/2019/09/Bobina-70x25mm-3.jpg",
  },
  {
    codigo: "1297",
    descricao: "Etiqueta 90x16 mm(c/3600)",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTilyfiAzt1YB1tkYBkxeBjYX_06uwOut11LA&s",
  },
  {
    codigo: "1295",
    descricao: "adesivo validade",
    imagem: "/imagem/etiqueta-validade.jpeg",
  },
  {
    codigo: "18739",
    descricao: "Etiqueta amarela 32 x 25mm",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/431553/10_rolos_etiquetas_adesivas_amarela_33x22_mm_couche_3_colunas_espacamento_982_1_20180821151833.jpg",
  },
  {
    codigo: "14723",
    descricao: "Etiqueta S001TR colacril amarela gosmim c/ 21.0 (Validade)",
    imagem: "https://m.media-amazon.com/images/I/71r9Kanpx3L.jpg",
  },
  {
    codigo: "1298",
    descricao: "Etiqueta Pimaco 16,93mm x 44,45 mm",
    imagem:
      "https://cdn.awsli.com.br/600x1000/695/695703/produto/106343817/etiqueta_colacril_cc089_1693_x_4445_mm_com_10_folhas_600_etiquetas_7897690105763-smmkyr6wi9.jpg",
  },
  {
    codigo: "1300",
    descricao: "Extrator de grampos",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/04984.webp",
  },
  {
    codigo: "2828",
    descricao: "Fita adesiva (DUREX)",
    imagem:
      "https://elastobor.vtexassets.com/arquivos/ids/263073/FITA-ADESIVA-3M-PARA-EMBALAGEM-48MM-X-50M-TRANSPARENTE.jpg?v=638229550252170000",
  },
  {
    codigo: "6755",
    descricao: "Fita dupla face 3M",
    imagem:
      "https://cdn.dlojavirtual.com/static1/101499/sku/adesivos-fitas-e-colas-fita-dupla-face-fita-dupla-face-3m-fixa-forte-19mmx2m-p-1692193971153.jpg",
  },
  {
    codigo: "5704",
    descricao: "Fita vermelha (12mmx10m)",
    imagem:
      "https://dcdn-us.mitiendanube.com/stores/001/493/608/products/false-101-177086a4599f18c9e916842569460467-480-0.jpg",
  },
  {
    codigo: "4495",
    descricao: "Fita adesiva amarela 50x30mm 3m",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUieoNIlojq_-L4mW2E3fx-v2h3X7bvZTOug&s",
  },
  {
    codigo: "4496",
    descricao: "Fita adesiva vermelha 50x30mm 3m",
    imagem:
      "https://adecil.fbitsstatic.net/img/p/fita-de-demarcacao-uso-geral-3m-469-vermelha-50-mm-x-30-m-74515/259288-4.jpg?w=420&h=420&v=no-change&qs=ignore",
  },
  {
    codigo: "1302",
    descricao: "Grampeador",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1024570/grampeador_masterprint_mp_301_para_20_folhas_70761_1_60add5f9647f061178fea77bc02c9012.jpg",
  },
  {
    codigo: "1310",
    descricao: "Grampo 26/6",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/406359/grampo_galvanizado_26_6_12_6mm_x_6mm_masterprint_caixa_com_5000_unidades_3763_4_7f8766db744dada49b6c85ec5873ff36.jpg",
    observacao: "1 caixa equivale à 1 unidade.",
  },
  {
    codigo: "1316",
    descricao: "Grampo trilho plástico (pacote c/50)",
    imagem:
      "https://papelariacriativa.com.br/wp-content/uploads/grampo-trilho-plastico-dello-branco-pct50-0301e00202-1.jpg",
  },
  {
    codigo: "1319",
    descricao: "Lacre azul p/ carro de parada",
    imagem:
      "https://d1rpfggbb8iuri.cloudfront.net/Custom/Content/Products/10/10/1010472_lacre-de-seguranca-azul-numerado_m13_638654078516353431.webp",
  },
  {
    codigo: "1339",
    descricao: "Lacre para parada de carro amarelo",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_CNXqzwozwVi1AqPizvFMOnO3VKuk9i8uBg&s",
  },
  {
    codigo: "1344",
    descricao: "Lápis grafite",
    imagem:
      "https://b2bleonorashop.vtexassets.com/arquivos/ids/157733-800-auto?v=637673884361300000&width=800&height=auto&aspect=true",
  },
  {
    codigo: "4389",
    descricao: "Lápis grafite c/borracha",
    imagem:
      "https://lojapapelex.vtexassets.com/arquivos/ids/251264/lapis-preto-1205-cborracha-n-2-faber-02.jpg?v=638489642993130000",
  },
  {
    codigo: "1347",
    descricao: "Lápis p/quadro branco preto",
    imagem:
      "https://papelariacriativa.com.br/wp-content/uploads/caneta-pincel-p-quadro-branco-recarregvel-preto-masterprint-mp619-c-12-unidades-4.jpg",
  },
  {
    codigo: "1345",
    descricao: "Lápis p/quadro branco azul",
    imagem:
      "https://papelariacriativa.com.br/wp-content/uploads/caneta-pincel-p-quadro-branco-recarregavel-azul-masterprint-mp619-c-12-unidades-6.jpg",
  },
  {
    codigo: "1349",
    descricao: "Lápis p/quadro branco vermelho",
    imagem:
      "https://cdn.iset.io/assets/50203/produtos/4086/pincel-quadro-branco-recarreg-vel-4mm-vermelho-1-unidade-masterprint.jpg",
  },
  {
    codigo: "1217",
    descricao: "Liga 100und (Liga)",
    imagem: "https://recicleexpress.com.br/images/products/12146_1.jpg",
    observacao: "1 pacote equivale à 1 unidade.",
  },
  {
    codigo: "3157",
    descricao: "Livro ATA 200fls",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1236015/livro_ata_200_folhas_sao_domingos_5497_1_90b12bc4616a2bdfc8cabf55705268f6.jpg",
  },
  {
    codigo: "1352",
    descricao: "Livro atas 100 fls",
    imagem: "https://www.papelariadolly.com.br/wp-content/uploads/2022/08/LIVRO-ATA-SAO-DOMINGOS.jpeg",
  },
  {
    codigo: "1358",
    descricao: "Livro protocolo",
    imagem: "https://livrariascuritiba.vteximg.com.br/arquivos/ids/2032864-1000-1000/PP007331.jpg?v=638556159589130000",
  },
  {
    codigo: "1359",
    descricao: "Marca texto",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/01200.webp",
  },
  {
    codigo: "1360",
    descricao: "Marcador permanente azul ponta fina",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/978307/marcador_pilot_p_cd_dvd_2_0mm_azul_3415_1_fe2772a1e6094a77881faf26737f6d50.jpg",
  },
  {
    codigo: "1363",
    descricao: "Marcador permanente preto",
    imagem: "https://m.media-amazon.com/images/I/41xF3flsCzL._UF894,1000_QL80_.jpg",
  },
  {
    codigo: "3462",
    descricao: "Material BOPP branco cristal 60x60mm (opuspac)",
    imagem: "https://opuspac.com/wp-content/uploads/2024/06/rolo-cristal-p-3-600x442-1.webp",
    observacao: "Exclusivo CAF.",
  },
  {
    codigo: "2559",
    descricao: "Molha dedo",
    imagem:
      "https://casanarciso.cdn.magazord.com.br/img/2023/09/produto/11130/molha-dedo-maxcril.png?ims=fit-in/800x800/filters:fill(white)",
  },
  {
    codigo: "1367",
    descricao: "Organizador acrílico p/ parede c/ divisórias",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/25686.jpg",
  },
  {
    codigo: "1365",
    descricao: "Organizador de mesa 3 andares",
    imagem:
      "https://images-americanas.b2w.io/produtos/6012369770/imagens/organizador-escritorio-triplo-arquivo-bandeja-de-mesa-documentos-papel-correio-3-divisorias-premium/6012369788_1_large.jpg",
  },
  {
    codigo: "1142",
    descricao: "Papel A4 ofício resma 500fls",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/406359/180_papel_a4_sulfite_chamex_office_210mm_x_297mm_75g_resma_com_500_folhas_759_1_20220707124555.jpg",
  },
  {
    codigo: "1368",
    descricao: "Papel carbono preto",
    imagem: "https://fotos.oceanob2b.com/High/020946_3.jpg?ims=450x",
  },
  {
    codigo: "4033",
    descricao: "Papel fotográfico",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/787737/papel_fotografico_glossy_a4_210mmx297mm_180g_com_50_folhas_masterprint_531_1_20201214020123.jpg",
  },
  {
    codigo: "2115",
    descricao: "Papel lençol descartável rolo",
    imagem:
      "https://cdn.awsli.com.br/600x450/1795/1795392/produto/138561400/papel-lencol-descartave-branco-70x50-rii7w02ekw.png",
  },
  {
    codigo: "5269",
    descricao: "Papel para certificado Verge 120g",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1234842/papel_verge_branco_a4_120g_com_50_folhas_masterprint_685_1_3b4f398194b2ad2f2dfd784a72013475.jpg",
  },
  {
    codigo: "3995",
    descricao: "Papel ultrassom USG UPP 110S termosensível Sony",
    imagem:
      "https://althis.cdn.magazord.com.br/img/2020/06/produto/903/11626-filme-p-ultrassonografia-110-mm-x-20-mt-upp-110-s-sony.jpg?ims=fit-in/800x800/filters:fill(white)",
    observacao: "Exclusivo Centro Cirúrgico.",
  },
  {
    codigo: "13074",
    descricao: "Papel ultrassom USG UPP 210 HD Sony",
    imagem:"https://cdn.awsli.com.br/300x300/1344/1344566/produto/52370116/e9ac24f6d7.jpg",
    observacao: "Exclusivo Centro Cirúrgico.",
  },
  {
    codigo: "1372",
    descricao: "Pasta AZ",
    imagem:
      "https://dcdn-us.mitiendanube.com/stores/001/143/021/products/5094_2_11-ed454f18543b9a575a15919196600216-640-0.jpg",
  },
  {
    codigo: "1373",
    descricao: "Pasta c/ trilho (plástico)",
    imagem:
      "https://www.lupel.com.br/wp-content/uploads/2023/12/Pasta-Com-Grampo-Trilho-Plastico-Oficio-Varias-Cores-ACP.webp",
  },
  {
    codigo: "1374",
    descricao: "Pasta c/aba elástico 40mm",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1024570/90_pasta_com_elastico_dello_40mm_top_line_cristal_65671_1_3acba6daa3e8c8d35d88c41d6b270ae0.jpeg",
  },
  {
    codigo: "1435",
    descricao: "Pasta catálogo",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/01164.webp",
  },
  {
    codigo: "4570",
    descricao: "Pasta com aba elástico polipropileno A4",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/02129.webp",
  },
  {
    codigo: "4005",
    descricao: "Pasta L A4",
    imagem: "https://images.tcdn.com.br/img/img_prod/943551/pasta_em_l_pp_0_15_a4_un_807_1_c2d154d8377b9c1ef8b31bafb3f978a2.jpg",
  },
  {
    codigo: "2570",
    descricao: "Pasta sanfonada",
    imagem: "https://images.tcdn.com.br/img/img_prod/853717/pasta_sanfonada_a4_12_divisoes_cristal_1027_acp_5271_1_9fde8d6391af1ba405b5e2632be43ee1.jpeg",
  },
  {
    codigo: "2574",
    descricao: "Pasta suspensa",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/01186.webp",
  },
  {
    codigo: "2558",
    descricao: "Percevejo",
    imagem: "https://casanarciso.cdn.magazord.com.br/img/2022/08/produto/3183/percevejo.jpg?ims=fit-in/800x800/filters:fill(white)",
  },
  {
    codigo: "3156",
    descricao: "Perfurador de papel c/2 furos p/ 60fls",
    imagem: "https://m.media-amazon.com/images/I/51-VEFpYszL.jpg",
  },
  {
    codigo: "19397",
    descricao: "Perfurador de papel em metal 2 furos p/20 folhas",
    imagem: "https://a-static.mlcdn.com.br/1500x1500/perfurador-de-papel-metal-2-furos-preto-ate-20-folhas-resistente-duravel-ideal-escritorios-expedicao-arquivos-artesanato-masterprint/lojakento/11669/78e29d4c515f21f57bd5af0a2c4d6841.jpeg",
  },
  {
    codigo: "2565",
    descricao: "Pilha 12V A23",
    imagem: "https://www.eletropecas.com/_uploads/ProdutoDestaque/ProdutoDestaque_14545_orig.jpg",
    observacao: "Para controle de portão.",
  },
  {
    codigo: "15689",
    descricao: "Pilha alcalina AA",
    imagem: "https://elgin.vtexassets.com/arquivos/ids/155558-800-800?v=638658035189570000&width=800&height=800&aspect=true",
  },
  {
    codigo: "1433",
    descricao: "Pilha alcalina AAA",
    imagem: "https://elgin.vtexassets.com/arquivos/ids/155566/7897013534218_0.jpg?v=638658035211200000",
    observacao: "Pilha palito.",
  },
  {
    codigo: "1434",
    descricao: "Pilha tipo C",
    imagem: "https://cdn.awsli.com.br/600x700/1594/1594408/produto/18550168111d4f6f8f7.jpg",
    observacao: "Uso em laringoscópio",
  },
  {
    codigo: "1436",
    descricao: "Ponta 0.7",
    imagem: "https://acdn-us.mitiendanube.com/stores/001/744/461/products/df687d99d4eb865d9d02288bed9dfca81-53f2e21e5fc5aaf44916643139720061-1024-1024.png",
  },
  {
    codigo: "1812",
    descricao: "Porta lápis",
    imagem: "https://www.papelariadolly.com.br/wp-content/uploads/2022/08/PORTA-CANETA-CLIPS-CRISTAL-10250034-WALEU.jpg",
  },
  {
    codigo: "1813",
    descricao: "Prancheta Acrílica",
    imagem: "https://papelariacriativa.com.br/wp-content/uploads/prancheta-waleu-acrilico-oficio-prendedor-metal-cristal-10260019-1-1.jpg",
  },
  {
    codigo: "1815",
    descricao: "Pulseira adesiva 1x11 branco impressora zebrada",
    imagem: "https://images.tcdn.com.br/img/img_prod/549547/pulseira_zebra_z_band_adulto_1_x_11_branca_6_x_200_pulseiras_2286_1_a43aa0b3879c45e738c359f5e2651b0c.jpg",
  },
  {
    codigo: "4438",
    descricao: "Pulseira de identificação AMARELA",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8XGSgx-Y7HOVOvfrXdKFgEthRUYny79G_Ow&s",
  },
  {
    codigo: "5540",
    descricao: "Pulseira de identificação AZUL",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEITLm3tJ6Xpm5ViMp4y7u1c-k5AjFw1m0zA&s",
  },
  {
    codigo: "5541",
    descricao: "Pulseira de identificação CINZA",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn1VV9CvigPTi7n1jgqzWyrYOhBWvy_8eicw&s",
  },
  {
    codigo: "4439",
    descricao: "Pulseira de identificação LARANJA",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEXM2e7qDFT2xiFJkKduNFt5Az4cD4Y9dYgw&s",
  },
  {
    codigo: "4440",
    descricao: "Pulseira de identificação ROXA",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYykHLjmuQ_RxQvegId7Ygs_BUXA2rMEumLw&s",
  },
  {
    codigo: "4437",
    descricao: "Pulseira de identificação VERDE",
    imagem: "https://cdn.awsli.com.br/600x1000/761/761999/produto/313911540/7908716207030-ytbfth6g05.jpg",
  },
  {
    codigo: "4441",
    descricao: "Pulseira de identificação VERMELHA",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPTkH0-5xyAu1BJ8fICbpoXlebY1v8Hgy4Wg&s",
  },
  {
    codigo: "1818",
    descricao: "Régua (30 CM)",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/02957.webp",
  },
  {
    codigo: "12368",
    descricao: "RIBBON 55MMX600 METROS (OPUSPAC)",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDDw-fA7rm7oTx2I_2ploB5XdGTRW5mHFkEw&s",
    observacao: "Exclusivo CAF",
  },
  {
    codigo: "1820",
    descricao: "Ribbon de cera AZSO 110M de largura com película",
    imagem: "https://m.media-amazon.com/images/I/51xi3a0RdoL.jpg",
  },
  {
    codigo: "5450",
    descricao: "Saco alta 12x26",
    imagem: "https://multipelcomercio.agilecdn.com.br/7084_1.png",
    observacao: "Cada pacote contém 1000 unidades.",
  },
  {
    codigo: "3399",
    descricao: "Saco alta 6x26",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2Bio7LH0Mq-w1QVTEz17Q_xCdL7w2fZDkkQ&s",
    observacao: "Cada pacote contém 500 unidades. (Exclusivo Nutrição)",
  },
  {
    codigo: "2824",
    descricao: "Saco Com 4 Furos Plástico Médio 0,12 A4",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDmzLn3ul5yEA0RQLyG1NcLtdgIQWOBKFEvg&s",
  },
  {
    codigo: "5270",
    descricao: "Saco zip N° 04x04",
    imagem:
      "https://io.convertiez.com.br/m/plastrib/shop/products/images/1227/medium/saco-zip-n-0-04x04-talge-c100_1930.jpg",
    observacao: "Cada pacote contém 100 unidades.",
  },
  {
    codigo: "4591",
    descricao: "Saco de óbito XGG",
    imagem: "https://cbsmed.com.br/wp-content/uploads/2022/11/005640.jpg",
    observacao: "Exclusivo Hotelaria.",
  },
  {
    codigo: "1824",
    descricao: "Telefone C/fio",
    imagem: "https://esthec.com.br/wp-content/uploads/2022/01/Telefone-Com-Fio-Intelbras-Pleno-Preto.jpg",
  },
  {
    codigo: "1826",
    descricao: "Telefone S/fio",
    imagem: "https://a-static.mlcdn.com.br/800x560/telefone-sem-fio-intelbras-ts-2510-dect-6-0-com-agenda-identificador-de-chamadas-e-display-iluminado-preto/comandodigitalltda/752240317/a721a34ecb66f429c980134e20e48a9e.jpeg",
  },
  {
    codigo: "1863",
    descricao: "Termômetro clínico digital",
    imagem: "https://cdn.awsli.com.br/1707/1707275/produto/136174367/3374e9cb86.jpg",
  },
  {
    codigo: "6120",
    descricao: "TERMÔMETRO DIGITAL CULINÁRIO",
    imagem: "https://m.media-amazon.com/images/I/31TQvD+jI7L._UF894,1000_QL80_.jpg",
  },
  {
    codigo: "5880",
    descricao: "Termômetro higrômetro digital (AMBIENTE)",
    imagem: "https://lojainstrusul.f1cdn.com.br/view/1080/1080/false/true/3969.jpg?Mzk2OS0=",
  },
  {
    codigo: "6001",
    descricao: "Termômetro Pistola",
    imagem: "https://cesarnatal.com.br/wp-content/uploads/2020/12/tdi330_exbom.jpg",
  },
  {
    codigo: "1829",
    descricao: "Tesoura 17 CM",
    imagem: "https://tfdfgu.vtexassets.com/arquivos/ids/175618-800-800?v=638905104945630000&width=800&height=800&aspect=true",
  },
  {
    codigo: "1827",
    descricao: "Tesoura 20 CM",
    imagem: "https://a-static.mlcdn.com.br/800x560/tesoura-multiuso-profissional-grande-20cm-8-polegada-inox-clink/storebf/15900184056/4bac669af1145696c3b59ca6acc5fd6a.jpeg",
  },
  {
    codigo: "1831",
    descricao: "Tinta P/ Carimbo",
    imagem: "https://images.tcdn.com.br/img/img_prod/734691/tinta_p_carimbo_40ml_c_12_radex_1919_1_636606ab47fe055eca3b429009559020.png",
  },
  {
    codigo: "6096",
    descricao: "ÁLCOOL EM GEL SCRUB 800ML",
    imagem: "/imagem/scrub.jpeg",
    observacao: "Exclusivo centro cirúrgico.",
  },
  {
    codigo: "2573",
    descricao: "Pano multiuso (PERFEX)",
    imagem: "https://cdn.awsli.com.br/600x450/2525/2525056/produto/257249756/design-sem-nome--9--ts5qgnv36p.jpg",
  },
].map((item) => ({ ...item, categoria: "Almoxarifado" }))

// Lista de Descartáveis
const descartaveisItems = [
  {
    codigo: "2143",
    descricao: "Papel filme PVC",
    imagem: "https://cdn.awsli.com.br/600x450/63/63356/produto/93018133aaefdeea12.jpg",
  },
  {
    codigo: "2161",
    descricao: "COPO 50ML",
    imagem: "https://www.lanova.com.br/arquivos/DELDCC50MLBR000000-Copo-Descart%C3%A1vel-50ml-Branco-ABNT-Cristalcopo-5000-Unid-0000-1000X1000.png",
  },
  {
    codigo: "2156",
    descricao: "Copo 150 ml",
    imagem: "https://static.wixstatic.com/media/4e06f3_fcc6886c33ef4740bc3dbe5bf825bb8b~mv2.png/v1/fill/w_480,h_480,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/4e06f3_fcc6886c33ef4740bc3dbe5bf825bb8b~mv2.png",
  },
  {
    codigo: "2158",
    descricao: "Copo 180 ml",
    imagem: "https://images.tcdn.com.br/img/img_prod/675659/copo_plastico_180ml_agua_caixa_c_2500_cristalcopo_ps_509_1_b9821b7b7df7aacde417047afba248cc_20220728165408.jpg",
  },
  {
    codigo: "2160",
    descricao: "Copo 300 ml",
    imagem: "https://images.tcdn.com.br/img/img_prod/1098943/caixa_copo_descartavel_cc_300ml_transparente_2000und_111_1_41f1dccec9df75d2a6339cdc706288a3.jpg",
  },
  {
    codigo: "2162",
    descricao: "Pote de 100ml",
    imagem: "https://domplastic.com.br/wp-content/uploads/2023/05/caixa_de_pote_descartavel_100ml_com_2_000_potes_cristalcopo_871_1_c12b53d6d50e8262b5180c04e1c220ec.jpg",
    observacao: "Cada caixa contém 40 pacotes.",
  },
  {
    codigo: "2170",
    descricao: "Tampa pote 100ml",
    imagem: "https://images.tcdn.com.br/img/img_prod/816596/tampa_descartavel_p_copos_e_potes_100_150_180_e_200ml_cristalcopo_100un_1005_1_85d307eea8641bfdb65cd4c8723ae36a.jpg",
    observacao: "Cada caixa contém 40 pacotes.",
  },
  {
    codigo: "2960",
    descricao: "Pote descartável 200ml",
    imagem: "https://lh5.googleusercontent.com/proxy/hXwAxZtrS39x8GioN8qXAY5LsKP65fC4T_strhPz9v-a7yDPpzGc3gWjDJaHnINS4rewYkUUUDfn1MeVKuHYiyqavmAR2UGRZeSFlCtkrV0YSZga0RrxB5rmWc7DyfActw8IbScIEIS2lGajOya91i9kpnAE",
    observacao: "Cada caixa contém 20 pacotes.",
  },
  {
    codigo: "2961",
    descricao: "TAMPA DE 200ML",
    imagem:"https://a-static.mlcdn.com.br/800x560/tampa-para-copo-descartavel-200ml-300ml-330ml-s-furo-c-200-ultra-copos/comercialkinesis/19860-4pc/adef7059a2b32005b395effc380a7984.jpeg",
    observacao: "Cada caixa contém 20 pacotes.",
  },
  {
    codigo: "2171",
    descricao: "Tampa descartável 300 ml",
    imagem: "https://img.irroba.com.br/fit-in/600x600/filters:fill(fff):quality(80)/casememb/catalog66ba61161aaa9.jpg",
    observacao: "Cada caixa contém 40 pacotes.",
  },
  {
    codigo: "2163",
    descricao: "Copo térmico 180ml",
    imagem:"https://images.tcdn.com.br/img/img_prod/819339/copo_term_isopor_eps_branco_180ml_totalplast_50x20und_ctt_180_559_1_b746eec0a65e1a73f21017597f573136.jpg",
  },
  {
    codigo: "2169",
    descricao: "TAMPA COPO TÉRMICO",
    imagem:"https://a-static.mlcdn.com.br/1500x1500/tampa-para-copo-de-isopor-180ml-ultra-pp-com-1000-ultratherm-ultra-copos/olistplus/opm2y23h8b43rdn3/bc56a270d0b0281236ae8b96397097e9.jpeg",
    observacao: "Cada caixa contém 20 pacotes.",
  },
  {
    codigo: "2141",
    descricao: "M/900 (Sobretampa)",
    imagem: "https://cdn.awsli.com.br/1540/1540072/produto/142333307/f80fefa783.jpg",
    observacao: "Cada fardo contém 300 unidades.",
  },
  {
    codigo: "2175",
    descricao: "M/900 (Tampa)",
    imagem: "https://comercialalvorada.agilecdn.com.br/15459_1.jpg?v=517-1451154264",
    observacao: "Cada fardo contém 300 unidades.",
  },
  {
    codigo: "2166",
    descricao: "Prato 15cm",
    imagem:"https://images.tcdn.com.br/img/img_prod/1077701/prato_plastico_descartavel_branco_raso_15cm_cristalcopo_cx_c_1000_un_1115_1_5c52e0934d733adc1a47a6866a447b6b.png",
  },
  {
    codigo: "2168",
    descricao: "Prato 18cm",
    imagem: "https://img.irroba.com.br/fit-in/600x600/filters:fill(fff):quality(80)/casememb/catalog65b15eb5322ba.jpg",
  },
  {
    codigo: "2157",
    descricao: "Palito tradicional",
    imagem:"https://a-static.mlcdn.com.br/470x352/palitos-dental-rolico-de-madeira-gina-caixa-com-100-unidades/mamodass/95085c04078411ed821c4201ac185079/803c24c1ee80736df6d92b550ac8164d.jpg",
  },
  {
    codigo: "2573",
    descricao: "Pano multiuso (PERFEX)",
    imagem: "https://cdn.awsli.com.br/600x450/2525/2525056/produto/257249756/design-sem-nome--9--ts5qgnv36p.jpg",
  },
  {
    codigo: "2147",
    descricao: "Guardanapo",
    imagem: "https://www.multipackcomercial.com.br/media/catalog/product/cache/1/image/800x/17f82f742ffe127f42dca9de82fb58b1/0/0/00136400901.jpg",
    observacao: "Cada fardo contém 48 pacotes.",
  },
  {
    codigo: "2145",
    descricao: "Garfo refeição",
    imagem: "https://funchal.vtexassets.com/arquivos/ids/248773/capa_1_001.jpg?v=638508600093870000",
    observacao: "Cada caixa contém 20 pacotes.",
  },
  {
    codigo: "2153",
    descricao: "Colher descartável",
    imagem: "https://cdn.b4c.inf.br/storage/fcwdistribuidora/original/colher-plasticos-de-refeicao-16-cm-com-50-unidades-1715605125.jpg",
    observacao: "Cada caixa contém 20 pacotes.",
  },
  {
    codigo: "2155",
    descricao: "Colher de Sobremesa",
    imagem: "https://cdn.awsli.com.br/600x1000/761/761999/produto/145441112fb78546daf.jpg",
  },
  {
    codigo: "2142",
    descricao: "Faca descartável refeição",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/987957/faca_refeicao_branca_159_strawplast_50un_1778856_1_ad0ca31c1b5f6e12837770a04fb197c5.jpg",
    observacao: "Cada caixa contém 20 pacotes.",
  },
  {
    codigo: "2144",
    descricao: "GARFO SOBREMESA",
    imagem: "https://img.irroba.com.br/filters:fill(fff):quality(80)/casememb/catalog6672c01f045b1.jpg",
  },
  {
    codigo: "2152",
    descricao: "Canudo flexível",
    imagem:
      "https://embalagensbacarin.com.br/wp-content/uploads/2024/05/Canudo-Flexivel-Biodegradavel-Mod-874-Sache-Com-100-Unidades-Strawplast-3856.jpg",
  },
  {
    codigo: "2159",
    descricao: "Papel alumínio",
    imagem: "https://comercialqueiroz.agilecdn.com.br/001581.jpg?v=313-1449611762",
  },
  {
    codigo: "2165",
    descricao: "EMBALAGEM M1200",
    imagem: "https://multipelcomercio.agilecdn.com.br/7137_1.png",
    observacao: "Cada fardo contém 300 unidades.",
  },
  {
    codigo: "3062",
    descricao: "TAMPA EMBALAGEM M1200",
    imagem: "https://multipelcomercio.agilecdn.com.br/7032_1.png",
    observacao: "Cada fardo contém 300 unidades.",
  },
  {
    codigo: "2151",
    descricao: "MEXEDOR DE CAFÉ",
    imagem:
      "https://lojasbrilhante.vteximg.com.br/arquivos/ids/167584-1000-1000/mexedor-cafe-prafesta.jpg?v=637475325875600000",
  },
  {
    codigo: "3540",
    descricao: "POTE RETANGULAR (500ML)",
    imagem: "https://cdn.awsli.com.br/800x800/1615/1615759/produto/210273125/51l8xuojt6l-_ac_sx679_-hkotbn.jpg",
  },
  {
    codigo: "1860",
    descricao: "Bobina 40x60 10kg",
    imagem: "https://m.media-amazon.com/images/I/51YOfZs-EQL.jpg",
  },
  {
    codigo: "2820",
    descricao: "Bobina 25x35 2kg",
    imagem:
      "https://mwatacado.com.br/galerias/KeQl7PPLK1KkEDo/whatsapp-image-2023-07-03-at-13.43.49-4-O5xe7DDwroQa7rJ_lg.jpeg",
  },
  {
    codigo: "6441",
    descricao: "Bobina 20x30 1kg",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1247573/bobina_plastico_picotado_20x30_para_1kg_fundo_reto_41_1_d7e80f546b777286c7cb5b16773a4f18.jpg",
  },
  {
    codigo: "1868",
    descricao: "Bobina 30 x 40 3kg",
    imagem:
      "https://a-static.mlcdn.com.br/1500x1500/bobina-de-saco-plastico-30x40-picotado-3kg-plask/stacembalagens/89-73/889fe7817325685e30a80dc077dfe73a.jpeg",
  },
  {
    codigo: "1869",
    descricao: "Bobina 35 x 50 5kg",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/703508/bobina_saco_picotado_solda_funda_35x45_rl_plask_aprox_1_920kg_4195_1_bd6ed371cacd2174cdfc2fac015243e4.png",
  },
].map((item) => ({ ...item, categoria: "Descartáveis" }))

const higienizacaoItems = [
  {
    codigo: "1838",
    descricao: "ÁLCOOL 70% - REFIL PROLIN",
    imagem:
      "https://acdn-us.mitiendanube.com/stores/002/635/062/products/alcool-70-em-spray-sensy-refil-600-c_-2-valvulas1-4ee3a7abc954806b4516799768785262-640-0.jpg",
    observacao: "Caixa com 6 unidades.",
  },
  {
    codigo: "6096",
    descricao: "ÁLCOOL EM GEL SCRUB 800ML",
    imagem: "/imagem/scrub.jpeg",
  },
  {
    codigo: "12451",
    descricao: "ÁLCOOL ESPUMA 1450ML",
    imagem: "https://cmosqueira.com.br/wp-content/uploads/2021/09/opticare-espuma-1.jpg",
    observacao: "Caixa com 6 unidades.",
  },
  {
    codigo: "1873",
    descricao: "BOM AR",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1014612/odorizador_bom_ar_aerosol_aromatizante_de_ambiente_360ml_3365_1_a2ee7ac4fc45d9858de0a235c03ef901.jpeg",
  },
  {
    codigo: "1875",
    descricao: "BRILHA INOX",
    imagem:
      "https://cdn.awsli.com.br/800x800/1795/1795392/produto/237643921/brilha-inox-scotch-brite-spray-ihfa99nros.png",
  },
  {
    codigo: "1876",
    descricao: "CERA -5LT",
    imagem: "https://multipelcomercio.agilecdn.com.br/13064_1.png",
  },
  {
    codigo: "1881",
    descricao: "CLORO ESPUMA 5LT",
    imagem: "https://comercialqueiroz.agilecdn.com.br/062988.jpg",
  },
  {
    codigo: "1882",
    descricao: "CLORO 5% DE 5L (butterfly)",
    imagem: "https://www.gimba.com.br/objetosmidia/ExibirObjetoMidia?id=145442",
  },
  {
    codigo: "1883",
    descricao: "CLOROVERG (hortifrúti)",
    imagem: "/imagem/cloroverg.jpeg",
  },
  {
    codigo: "1889",
    descricao: "DESINFETANTE ALGAS MARINHAS (versátil)",
    imagem: "/imagem/algas-marinhas.jpeg",
  },
  {
    codigo: "1893",
    descricao: "DETERGENTE NEUTRO 5L",
    imagem: "/imagem/detergente-concentrado.jpeg",
  },
  {
    codigo: "1894",
    descricao: "DISCO REMOVEDOR",
    imagem: "https://cdn.awsli.com.br/600x450/2504/2504807/produto/190059317/2c631ee560.jpg",
  },
  {
    codigo: "6837",
    descricao: "ESPONJA SIMPLES DUPLA FACE",
    imagem: "https://cdn.awsli.com.br/600x1000/1027/1027618/produto/73327222/9a46f61368.jpg",
  },
  {
    codigo: "2668",
    descricao: "FIBRA 3M PESADA 102X230",
    imagem: "https://m.media-amazon.com/images/I/31i08++aZaL._UF894,1000_QL80_.jpg",
    observacao: "Pacote com 10 unidades.",
  },
  {
    codigo: "3305",
    descricao: "FIBRA LEVE AZUL 260X102",
    imagem:
      "https://cdn.awsli.com.br/600x450/1257/1257302/produto/321114962/whatsapp_image_2024-11-25_at_10-53-13-removebg-preview-isibr3ndiq.png",
    observacao: "Pacote com 10 unidades.",
  },
  {
    codigo: "2111",
    descricao: "PAPEL HIGIÊNICO ROLO",
    imagem: "https://www.marcamaiordistribuicao.com.br/imagens/informacoes/papel-higienico-hospitalar-02.webp",
    observacao: "Pacote com 8 unidades.",
  },
  {
    codigo: "2126",
    descricao: "PAPEL TOALHA BOBINA",
    imagem: "https://click.copapel.com.br/images/produtos/A01186.jpg",
    observacao: "Pacote com 6 unidades.",
  },
  {
    codigo: "15908",
    descricao: "PAPEL HIGIÊNICO SCOTT PUXE CENTRAL",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYSD3zB8FEz7f2kz_gSzpb5qlQcuC0JZcwCw&s",
    observacao: "Caixa com 12 unidades.",
  },
  {
    codigo: "2551",
    descricao: "PASTILHA SANITÁRIA",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/739678/pedra_sanitaria_22g_novof_c_12_2575_2_5f3fd1485e407deda63ab416408df5ac.jpg",
  },
  {
    codigo: "2552",
    descricao: "REMOVEDOR BECK 5LT",
    imagem: "https://comercialqueiroz.agilecdn.com.br/063032.jpg",
  },
  {
    codigo: "2110",
    descricao: "SABONETE C/ CLOREXIDINA REFIL 800 ML",
    imagem: "https://fotos.oceanob2b.com/High/043339_4.jpg?ims=450x",
    observacao: "Caixa com 6 unidades.",
  },
  {
    codigo: "23462",
    descricao: "Sabon Becker Harrop 800ml Espuma",
    imagem: "https://imagens.gimba.com.br/objetosmidia/ExibirObjetoMidia?Id=283114",
  },
  {
    codigo: "3578",
    descricao: "SABÃO LÍQUIDO PARA ROUPA",
    imagem:
      "https://acdn-us.mitiendanube.com/stores/001/289/535/products/404806_1-bf0f9f989b4362703117006607495138-640-0.png",
  },
  {
    codigo: "2118",
    descricao: "SACO DE LIXO 100LT (AZUL)",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/880282/180_saco_de_lixo_azul_100_litros_p05_100_unidades_749_1_525afb7da378d9da52d13f15af54cdbd.jpg",
    observacao: "Fardo com 1000 unidades.",
  },
  {
    codigo: "2468",
    descricao: "SACO DE LIXO 100LT (PRETO)",
    imagem:
      "https://cdn.izap.com.br/silldobrasil.com.br/plus/images?src=sill-paper/saco-100.jpg&mode=max&width=735&height=735",
    observacao: "Fardo com 1000 unidades.",
  },
  {
    codigo: "2119",
    descricao: "SACO DE LIXO 200LT (AZUL)",
    imagem: "https://cdn.iset.io/assets/48768/produtos/2106/97e88fb8577067903c673cb87da926d465e626bb673b3.png",
    observacao: "Fardo com 1000 unidades.",
  },
  {
    codigo: "2123",
    descricao: "SACO DE LIXO 200LT (PRETO)",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1077701/saco_plastico_preto_p_lixo_95x115x0_012_200l_c_50_un_521_1_5068055c7aa4fecf912598cf6f159845.png",
    observacao: "Fardo com 1000 unidades.",
  },
  {
    codigo: "2124",
    descricao: "SACO DE LIXO PRETO 40LT",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/315037/saco_para_lixo_40l_preto_pct_c_100_sordi_54196_1_8f2e5e2fa9a952242d56821cdbe90dfa.jpg",
    observacao: "Fardo com 2000 unidades.",
  },
  {
    codigo: "4591",
    descricao: "Saco de óbito XGG",
    imagem: "https://cbsmed.com.br/wp-content/uploads/2022/11/005640.jpg",
    observacao: "Exclusivo Hotelaria.",
  },
  {
    codigo: "19008",
    descricao: "SACO DE LIXO PRETO 100L (REFORÇADO)",
    imagem:
      "https://acdn-us.mitiendanube.com/stores/004/209/954/products/a1ec78b1a1fba3becc36873d86dcc86c-0d65e554dc0e8fed1d17341128085612-1024-1024.jpg",
    observacao: "Fardo com 1000 unidades.",
  },
  {
    codigo: "2120",
    descricao: "SACO HOSPITALAR 100LT (BRANCO)",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/1023690/saco_hospitalar_branco_infectante_100l_c_100_7237_1_bdfbc5ff33d2d1d984f915b7d86dccc9.jpg",
    observacao: "Fardo com 1000 unidades.",
  },
  {
    codigo: "2121",
    descricao: "SACO HOSPITALAR 200LT (BRANCO)",
    imagem:
      "https://a-static.mlcdn.com.br/800x560/sacos-para-lixo-hospitalar-infectante-200-litros-100-un-rava/colincomercio/b7486218094d11ecabb14201ac185013/7947e97bd69377412a22d4a8c85c5e20.jpeg",
    observacao: "Fardo com 1000 unidades.",
  },
  {
    codigo: "2765",
    descricao: "SELADOR 5LT",
    imagem: "/imagem/selador.jpeg",
  },
  {
    codigo: "16361",
    descricao: "Sabonete spray scott",
    imagem:
      "https://a-static.mlcdn.com.br/1500x1500/sabonete-spray-uso-geral-scott-refil-kit-c-6-un-400ml/cliksshop/3038/bec1d55bd741c9c9a58079b9d68f4972.jpeg",
    observacao: "Caixa com 6 unidades.",
  },
  {
    codigo: "5460",
    descricao: "VASSOURA PIAÇAVA",
    imagem:
      "https://www.artlimpbrasil.com.br/pub/media/catalog/product/cache/6fb2a49fda90fa3bc27e8290a21c793e/v/a/vassoura_com_cabo.jpg",
  },
  {
    codigo: "6473",
    descricao: "PEROX 5LT 4D",
    imagem:
      "https://lh5.googleusercontent.com/proxy/1vjY1OLi2mVSmfdlUiuYy0GDiJp4K-mPDDpPvgs-S106pOE8BzHGfElp47n9WqayzGUeeJPtOWeAps8eHhWMJimCC1-nLvHktGZ9MdCs8AbACaxEwwT6AaxZNBD11CjDSBNsktSZiSzqoUIQv5teJfhrw4At-siB1zGrkBcBiIOEOQ4AIGpkkfb2kToWXdWdPDs5x25zbcTDlDJfh_2_fEw0PSviX8hefbxnaMzSwuWDCnNI",
  },
  {
    codigo: "15377",
    descricao: "LIMP TIRA LIMO VEJA",
    imagem: "https://m.media-amazon.com/images/I/611gml635tL.jpg",
  },
  {
    codigo: "2116",
    descricao: "LIMPA ALUMÍNIO",
    imagem: "/imagem/limpa-aluminio.jpeg",
  },
  {
    codigo: "2125",
    descricao: "Papel toalha interfolhado",
    imagem: "https://cdn.awsli.com.br/446/446822/produto/19577202/939adfe825.jpg",
    observacao: "Caixa com 12 unidades.",
  },
  {
    codigo: "12370",
    descricao: "Lustra móveis",
    imagem:
      "https://medlimp.com.br/wp-content/uploads/2022/08/109040-Butterfly-Lustra-Moveis-200ml-Lavanda-600x600-1.png",
  },
  {
    codigo: "12872",
    descricao: "Limpa pedras",
    imagem: "/imagem/limpa-pedras.jpeg",
  },
  {
    codigo: "4259",
    descricao: "ESPÁTULA INOX MULTIUSO",
    imagem: "https://cdn.awsli.com.br/1677/1677137/produto/75420529/875936b552.jpg",
  },
  {
    codigo: "6783",
    descricao: "VEJA MULTIUSO 500ML",
    imagem:
      "https://superprix.vteximg.com.br/arquivos/ids/176606/Limpador-Veja-Multiuso-Campestre-500ml--10--de-desconto-.png?v=636476489509970000",
  },
  {
    codigo: "1874",
    descricao: "Bombril esponja",
    imagem: "https://s3.amazonaws.com/lepok.w/produtos/produtos/16529.webp",
  },
  {
    codigo: "1886",
    descricao: "LIMPA FORNO (DESINCRUSTANTE)",
    imagem:
      "https://images.tcdn.com.br/img/img_prod/755643/90_desincrustante_versatil_al2050_5l_becker_2459_1_984c961d1ee7ebedf2c6408e0aeeda2e.jpg",
  },
  {
    codigo: "2573",
    descricao: "Pano multiuso (PERFEX)",
    imagem:
      "https://cdn.awsli.com.br/600x450/2525/2525056/produto/257249756/design-sem-nome--9--ts5qgnv36p.jpg",
  },
].map((item) => ({ ...item, categoria: "Higienização" }))

export default function AlmoxarifadoInventory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("Almoxarifado")
  const [higienizacaoPassword, setHigienizacaoPassword] = useState("")
  const [isHigienizacaoUnlocked, setIsHigienizacaoUnlocked] = useState(false)
  const [passwordError, setPasswordError] = useState(false)
  const [showSplash, setShowSplash] = useState(true)
  const { theme, setTheme } = useTheme()

  const almoxarifadoFiltered = almoxarifadoItems.filter((item) => !["6061", "4796", "1288"].includes(item.codigo))

  const categories = ["Almoxarifado", "Descartáveis", "Higienização"]

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (higienizacaoPassword.toLowerCase() === "apoio") {
      setIsHigienizacaoUnlocked(true)
      setPasswordError(false)
    } else {
      setPasswordError(true)
      setIsHigienizacaoUnlocked(false)
    }
  }

  const filteredItems = useMemo(() => {
    const allItems = [...almoxarifadoFiltered, ...descartaveisItems, ...higienizacaoItems]
    const normalizedSearchTerm = normalizeString(searchTerm)

    if (!normalizedSearchTerm) {
      return allItems
        .filter((item) => item.categoria === selectedCategory)
        .sort((a, b) => a.descricao.localeCompare(b.descricao))
    }

    const searchTermTokens = normalizedSearchTerm.split(/\s+/).filter(Boolean)

    return allItems
      .filter((item) => {
        if (item.categoria !== selectedCategory) {
          return false
        }

        const normalizedItemCode = normalizeString(item.codigo)
        const normalizedItemDescription = normalizeString(item.descricao)

        if (normalizedItemCode.includes(normalizedSearchTerm)) {
          return true
        }

        const descriptionTokens = normalizedItemDescription.split(/\s+/).filter(Boolean)

        return searchTermTokens.every((stToken) => descriptionTokens.some((dtToken) => dtToken.includes(stToken)))
      })
      .sort((a, b) => a.descricao.localeCompare(b.descricao))
  }, [searchTerm, selectedCategory])

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedCode(code)
      setTimeout(() => {
        setCopiedCode(null)
      }, 2000)
    })
  }

  const handleSplashAnimationComplete = () => {
    setShowSplash(false)
  }

  return (
    <>
      {showSplash && <SplashScreen onAnimationComplete={handleSplashAnimationComplete} />}
      <div
        className={`min-h-screen bg-fundo-claro dark:bg-gray-900 font-sans antialiased ${showSplash ? "hidden" : ""}`}
      >
        <header className="bg-white shadow-md border-b border-fundo-claro dark:bg-background dark:border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.png"
                alt="Hospital Memorial São Francisco"
                width={70}
                height={70}
                className="object-contain"
              />
              <div className="flex flex-col">
                <h1 className="text-3xl font-extrabold text-texto-principal tracking-tight">Almoxarifado</h1>
                <p className="text-azul-petroleo font-semibold text-lg">Hospital Memorial São Francisco</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Alternar tema"
              >
                {theme === "dark" ? (
                  <Sun className="h-6 w-6 text-verde-suave" />
                ) : (
                  <Moon className="h-6 w-6 text-azul-petroleo" />
                )}
              </Button>
              <Package className="h-10 w-10 text-verde-suave" />
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-fundo-claro dark:border-gray-700 p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
              <div className="relative flex-1 w-full sm:max-w-2xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-texto-principal opacity-60 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Buscar por código ou descrição do material..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-10 h-12 text-base border-2 border-verde-suave focus:border-azul-petroleo text-texto-principal rounded-lg shadow-sm transition-all duration-200 ease-in-out dark:bg-input dark:text-foreground dark:border-border dark:focus:border-primary"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-texto-principal opacity-60 hover:text-vermelho-escuro transition-colors"
                    aria-label="Limpar busca"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-3 mt-4 sm:mt-0">
                <Badge className="text-sm px-4 py-2 bg-verde-suave/10 text-verde-suave font-medium rounded-full dark:bg-verde-suave/20 dark:text-verde-suave">
                  Total de Itens: {almoxarifadoFiltered.length + descartaveisItems.length + higienizacaoItems.length}
                </Badge>
                <Badge
                  variant="outline"
                  className="text-sm px-4 py-2 border-verde-suave text-verde-suave font-medium rounded-full bg-verde-suave/5 dark:border-verde-suave dark:text-verde-suave dark:bg-verde-suave/10"
                >
                  Itens Exibidos: {filteredItems.length}
                </Badge>
              </div>
            </div>

            {searchTerm && (
              <div className="mt-5 text-base text-texto-principal">
                Resultados para: <span className="font-semibold text-azul-petroleo">"{searchTerm}"</span>
              </div>
            )}
          </section>

          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-fundo-claro dark:border-gray-700 p-4 mb-8">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-3 h-12 bg-fundo-claro dark:bg-gray-700">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="text-texto-principal data-[state=active]:bg-verde-suave data-[state=active]:text-white data-[state=active]:shadow-sm data-[state=active]:font-semibold hover:bg-verde-suave/10 dark:text-foreground dark:data-[state=active]:bg-verde-suave dark:data-[state=active]:text-white dark:hover:bg-verde-suave/20"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsContent value={selectedCategory} className="mt-6">
                {selectedCategory === "Higienização" && !isHigienizacaoUnlocked ? (
                  <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-fundo-claro dark:border-gray-700">
                    <Lock className="h-16 w-16 text-azul-petroleo mx-auto mb-6" />
                    <h3 className="text-xl font-bold text-texto-principal mb-3">Acesso Restrito</h3>
                    <p className="text-texto-principal opacity-80 text-lg mb-6 text-center">
                      Por favor, insira a senha para visualizar os itens de Higienização.
                    </p>
                    <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4 w-full max-w-xs">
                      <Input
                        type="password"
                        placeholder="Senha"
                        value={higienizacaoPassword}
                        onChange={(e) => setHigienizacaoPassword(e.target.value)}
                        className={`h-12 text-base border-2 ${
                          passwordError ? "border-vermelho-escuro" : "border-verde-suave"
                        } focus:border-azul-petroleo text-texto-principal rounded-lg shadow-sm transition-all duration-200 ease-in-out dark:bg-input dark:text-foreground dark:border-border dark:focus:border-primary`}
                      />
                      {passwordError && (
                        <p className="text-vermelho-escuro text-sm text-center">Senha incorreta. Tente novamente.</p>
                      )}
                      <Button
                        type="submit"
                        className="w-full bg-verde-suave text-white hover:bg-verde-escuro-suave transition-colors"
                      >
                        Acessar
                      </Button>
                    </form>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredItems.length > 0 ? (
                      filteredItems.map((item) => (
                        <Card
                          key={item.codigo}
                          className="group hover:shadow-xl transition-all duration-300 ease-in-out border-l-4 border-verde-suave rounded-lg overflow-hidden transform hover:-translate-y-1 bg-white dark:bg-gray-800 dark:border-l-verde-suave dark:border-gray-700"
                        >
                          <CardHeader className="pb-3 bg-fundo-claro dark:bg-gray-700">
                            <div className="flex items-center justify-between">
                              <Badge className="font-mono text-xs px-3 py-1 bg-vermelho-escuro/10 text-vermelho-escuro font-medium rounded-full dark:bg-vermelho-escuro/20 dark:text-vermelho-escuro">
                                Código: {item.codigo}
                              </Badge>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleCopyCode(item.codigo)}
                                className="text-azul-petroleo hover:bg-verde-suave/10 hover:text-verde-escuro-suave transition-colors duration-200 dark:text-azul-petroleo dark:hover:bg-verde-suave/20 dark:hover:text-verde-escuro-suave"
                              >
                                {copiedCode === item.codigo ? (
                                  <>
                                    <Check className="h-4 w-4 mr-1" /> Copiado!
                                  </>
                                ) : (
                                  "Copiar"
                                )}
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent className="p-4 space-y-4">
                            <div className="aspect-square bg-fundo-claro dark:bg-gray-700 rounded-lg flex items-center justify-center overflow-hidden border border-fundo-claro dark:border-gray-600">
                              {item.imagem ? (
                                <Image
                                  src={item.imagem || "/placeholder.svg"}
                                  alt={item.descricao}
                                  width={200}
                                  height={200}
                                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                                />
                              ) : (
                                <Package className="h-16 w-16 text-azul-petroleo" />
                              )}
                            </div>
                            <div>
                              <CardTitle className="text-lg font-semibold leading-snug text-texto-principal line-clamp-3">
                                {item.descricao}
                              </CardTitle>
                              {item.categoria && (
                                <Badge className="mt-2 text-xs bg-azul-petroleo/10 text-azul-petroleo dark:bg-azul-petroleo/20 dark:text-azul-petroleo">
                                  {item.categoria}
                                </Badge>
                              )}
                              {item.observacao && (
                                <p className="mt-2 text-sm text-vermelho-escuro font-medium">Obs: {item.observacao}</p>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <div className="col-span-full text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-fundo-claro dark:border-gray-700">
                        <Package className="h-16 w-16 text-azul-petroleo mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-texto-principal mb-3">Nenhum material encontrado</h3>
                        <p className="text-texto-principal opacity-80 text-lg">
                          Não encontramos itens que correspondam à sua busca nesta categoria.
                          <br />
                          Tente ajustar o termo de pesquisa ou limpar os filtros.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </section>
        </main>

        <footer className="bg-azul-petroleo text-white mt-12 py-6 shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Hospital Memorial São Francisco"
                width={50}
                height={50}
                className="object-contain filter brightness-150"
              />
              <div className="text-left">
                <p className="text-lg font-semibold">Hospital Memorial São Francisco</p>
                <p className="text-sm text-white opacity-80">Servir com o coração</p>
              </div>
            </div>
            <p className="text-sm text-white opacity-80 text-center sm:text-right">
              © {new Date().getFullYear()} Todos os direitos reservados.
            </p>
          </div>
        </footer>
      </div>
      <BackToTopButton />
    </>
  )
}
