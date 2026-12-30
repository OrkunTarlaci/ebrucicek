// Yönetim panelindeki hazır çiçek kütüphanesi (kaynak liste).
// Satır: Tür adı | botanik adı | çizim türü | kategori | fiyat | renkler | (varsa) sabit orta renk
// Renkler: tek harfli kodlar (R tablosu) ya da "Ad=#ana/#orta" biçiminde özel renk. "=#ana/#orta" yalnızca tür adıyla görünür.
const R={k:['Kırmızı','#D1303F','#7A1423'],p:['Pembe','#F4A6B8','#D9667F'],b:['Beyaz','#FFFFFF','#E9E2D2'],s:['Sarı','#F6D04D','#E0A526'],t:['Turuncu','#F28C4B','#C65A1B'],m:['Mor','#8E4FB3','#5B2E91'],l:['Lila','#C3B1E1','#8E75BF'],v:['Mavi','#6C9BE0','#3B6FB5'],o:['Bordo','#8C1C2B','#4A0D17'],f:['Fuşya','#D6336C','#8E1B47'],n:['Somon','#F6A58F','#D8745C'],c:['Krem','#F8E9D2','#E2C9A0'],e:['Şeftali','#FBD5B5','#F0A57A'],y:['Yeşil','#C6E0B4','#8DB36F']};
const K={G:'Güller',P:'Şakayık & Karanfil',L:'Lale & Lilyum',D:'Papatya & Gerbera',X:'Egzotik & Orkide',Y:'Dolgu & Yeşillik',B:'Bahçe & Saksı Çiçekleri',W:'Kır Çiçekleri',N:'Soğanlı Bahar Çiçekleri',S:'Salkım & Başak Çiçekler',A:'Çiçekli Dal & Meyve',U:'Sukulent & Kaktüs'};
const SATIR=`
Gül|Rosa hybrida|rose|G|110|Siyah=#3A1219/#1C070B Kahve=#B98E72/#7E5842 Mercan=#F2705C/#B93A2B Gece Mavisi=#3F55A8/#20306B Eflatun=#B07CC6/#74418F Kayısı=#F6B27A/#D77F3E Pudra=#EFCFC8/#CDA097 Altın=#EDB53A/#B57A12
Sprey Gül|Rosa spray|rose|G|95|Beyaz=#FEFAF4/#E9DCC4 Kırmızı=#C9283A/#75121F Sarı=#F7D764/#E0A836 Turuncu=#F3964F/#C8601E
İngiliz Gülü|Rosa 'David Austin'|peony|G|140|Krem=#F8E6CF/#E8BE92 Pembe=#F3BCC8/#D98098 Sarı=#F6D888/#DDA545 Kırmızı=#B3263B/#6A0F1F
Yabani Gül|Rosa canina|yabangulu|G|90|Beyaz=#FFFDF8/#F5D04A Fuşya=#DE5B92/#F5D04A
Kuşburnu Gülü|Rosa rugosa|yabangulu|G|95|=#D2478A/#F2C23A
Yediveren Gül|Rosa chinensis|rose|G|100|=#EE8FA6/#C04E6C
Kamelya|Camellia japonica|kamelya|P|140|k f n Çizgili Pembe=#F7C9D2/#C9415F
Gardenya|Gardenia jasminoides|gardenya|G|130|Krem=#F9EFD8/#E8D09A
Begonya|Begonia tuberhybrida|kamelya|B|95|s t p b
Ranunkulus|Ranunculus asiaticus|ranunkulus|P|120|m n f c o
Düğün Çiçeği|Ranunculus acris|cuha|W|45|=#F8D22A/#E8A818
Şakayık|Paeonia lactiflora|peony|P|155|k f c l Sarı=#F7DF8E/#E0B04A
Anadolu Şakayığı|Paeonia mascula|yabangulu|P|140|=#C2386A/#F2C23A
Karanfil|Dianthus caryophyllus|carn|P|65|y o n c f Kahverengi=#A9705A/#6B3B2C
Hüsnüyusuf|Dianthus barbatus|hussunuyusuf|P|60|k b p m n
Çin Karanfili|Dianthus chinensis|cuha|P|55|k p b
Dahlia|Dahlia pinnata|dahlia|D|95|m k n l Siyah=#4A1420/#25080F
Pompon Dahlia|Dahlia pompon|pompon|D|95|s t b k l
Kasımpatı|Chrysanthemum morifolium|mum|D|70|t k n
Pompon Kasımpatı|Chrysanthemum pompon|pompon|D|70|y p Mor=#A97BD0/#6E44A6
Örümcek Kasımpatı|Chrysanthemum 'Spider'|orumcek|D|85|b s p y m t
Santini|Chrysanthemum santini|aster|D|65|b s p m
Zinya|Zinnia elegans|zinya|D|65|k p b s t m y f
Kadife Çiçeği|Tagetes erecta|kadife|B|50|s t Bakır=#C5521B/#7A2A0E
Aynısafa|Calendula officinalis|aynisafa|D|50|s t Kayısı=#F8B878/#A8602A
Aster|Aster amellus|aster|D|60|p b v m f
Çin Asteri|Callistephus chinensis|mum|D|65|Mor=#7A52B8/#4A2A86 Pembe=#F28FB4/#C44E80 Beyaz=#FEFCF6/#E9E0B8
Margarit|Argyranthemum frutescens|daisy|D|55|=#FFFDF8/#F2B93A
Oxeye Papatya|Leucanthemum superbum|daisy|D|60|Şasta=#FEFEFA/#E8AC28
Afrika Papatyası|Osteospermum ecklonis|aster|D|60|m b t p|#4A3A86
Koyungözü|Bellis perennis|kucukpapatya|W|40|=#FFFFFF/#F6C700 Pembe=#F7B0C4/#F6C700
Papatya|Matricaria chamomilla|kucukpapatya|W|45|Sprey=#FFFDF6/#F2BE22
Mavi Papatya|Felicia amelloides|aster|D|60|=#6C9BE0/#F6D04D
Ekinezya|Echinacea purpurea|ekinezya|D|75|p b s t k|#8B4A1A
Gayret Çiçeği|Gaillardia aristata|gayret|D|60|=#D9422B/#F6C020 Sarı=#F6B820/#F8DC5A
Rudbekya|Rudbeckia hirta|rudbekya|D|65|s Kızıl=#B8441C/#3B1A0C Limon=#F8E058/#5A4A1E
Gazanya|Gazania rigens|gazanya|D|60|s t k p b|#6E2A1C
Ayçiçeği|Helianthus annuus|sun|D|85|Kızıl=#B5481C/#3A1A0E Limon=#F9E27A/#6B5423
Gerbera|Gerbera jamesonii|gerbera|D|75|o e y f|#3A2F2A
Peygamber Çiçeği|Centaurea cyanus|peygamber|W|55|v p b m
Dağ Kantaronu|Centaurea montana|peygamber|W|55|=#5A6FD8/#8E3A8A
Hindiba Çiçeği|Cichorium intybus|aster|W|45|=#7FA8EE/#4A6FC0
Karahindiba|Taraxacum officinale|karahindiba|W|35|=#F8D020/#E09A10
Turuncu Şahinotu|Pilosella aurantiaca|karahindiba|W|40|=#F0702B/#C2401A
Skabiyoz|Scabiosa atropurpurea|skabiyoz|W|65|l b p v Bordo=#6E1430/#3A0818
Çörek Otu Çiçeği|Nigella damascena|corekotu|W|55|v b p
Edelvays|Leontopodium alpinum|edelvays|W|90|=#FBFAF2/#E0C040
Ölmez Çiçek|Helichrysum bracteatum|olmez|Y|50|s t p b k
Altın Otu|Helichrysum arenarium|altincubuk|W|40|=#F2CB2E/#C99A12
Mavi Kanat|Catananche caerulea|corekotu|W|55|=#7A94E6/#2E3A8E
Gelincik|Papaver rhoeas|poppy|W|60|b s n
İzlanda Gelinciği|Papaver nudicaule|poppy|W|65|s t b p n|#E8C020
Haşhaş|Papaver somniferum|poppy|W|65|l f o|#3A2A4A
Şark Gelinciği|Papaver orientale|poppy|W|75|=#F0502B/#241A24
Kaliforniya Gelinciği|Eschscholzia californica|cigdem|W|50|=#F69A1B/#E0701B
Mavi Haşhaş|Meconopsis betonicifolia|poppy|W|120|=#5AA0E8/#F2C23A
Anemon|Anemone coronaria|anemone|P|90|v n f l|#241A33
Dağ Lalesi|Anemone blanda|aster|N|60|=#8E9FF0/#F2E27A
Japon Anemonu|Anemone hupehensis|yabangulu|B|80|p b|#F2C23A
Noel Gülü|Helleborus niger|noelgulu|B|110|b y p o m|#8DB36F
Akasma|Clematis viticella|akasma|B|95|m b p v k|#F2EBC8
Çarkıfelek|Passiflora caerulea|carkifelek|X|140|=#C9B8F0/#4A2A8E Kırmızı=#D93A4A/#7A1430
Haseki Küpesi|Aquilegia vulgaris|haseki|W|75|v p m k s|#FFF6D8
Hezaren|Delphinium elatum|spire|S|95|Lila=#C9B0EA/#8A66C0 Gece Mavisi=#2F4AB8/#16246E
Tarla Hezareni|Consolida ajacis|spire|S|65|v p b m
Düğün Pervanesi|Trollius europaeus|ranunkulus|W|75|=#F8D83A/#E6A81C
Kurtboğan|Aconitum napellus|adacayi|S|70|=#4A3FA8/#251C6E
Lisyantus|Eustoma grandiflorum|ruffle|P|115|y f e Bordo=#7A1A40/#3E0A20
Çan Kılıfı Lisyantus|Eustoma russellianum|besli|P|100|=#7F6FD0/#F2F0D0
Hibiskus|Hibiscus rosa-sinensis|hibiscus|X|120|b m n|#A01B48
Ağaç Hatmi|Hibiscus syriacus|hibiscus|A|95|Mor=#A98AE0/#7A1450 Beyaz=#FFFFFF/#C2185B Pembe=#F2A8C8/#A01B58
Hatmi|Alcea rosea|gulhatmi|S|80|p k b s Siyah=#4A1226/#26060F
Ebegümeci|Malva sylvestris|besli|W|45|=#C77BD0/#7A2A8E
Lavatera|Lavatera trimestris|hibiscus|B|65|=#F29AC0/#B8457E
Petunya|Petunia hybrida|petunya|B|55|p b k m l Siyah=#3A1A38/#F0D860
Kalibrahoa|Calibrachoa|petunya|B|50|s t f|#C2570C
Kahkaha Çiçeği|Ipomoea purpurea|petunya|B|55|v p m|#FFFFFF
Boru Çiçeği|Brugmansia arborea|kala|X|110|=#FCE9C0/#F2D27A Pembe=#F6C0C4/#F2D27A
Tütün Çiçeği|Nicotiana alata|petunya|B|55|=#D8E8A8/#8DB36F
Latin Çiçeği|Tropaeolum majus|besli|B|55|t s k|#F6B020
Hercai Menekşe|Viola tricolor|pansy|B|55|m s b v k t|#F6D04D
Menekşe|Viola odorata|pansy|B|50|=#6A3FB0/#EDE3FA Beyaz=#FFFFFF/#C9B0EA
Afrika Menekşesi|Saintpaulia ionantha|cuha|B|70|m p b v|#F6D04D
Çuha Çiçeği|Primula vulgaris|cuha|B|50|k s p m b t v|#F6D04D
Ayı Kulağı|Primula auricula|verbena|B|60|=#8E2A5E/#FFF6D8
Siklamen|Cyclamen persicum|siklamen|B|80|k p b f m n
Camgüzeli|Impatiens walleriana|besli|B|50|k p b t m
Yeni Gine Camgüzeli|Impatiens hawkeri|besli|B|60|f n l
Sardunya|Pelargonium zonale|sardunya|B|75|k p b n f
Sarkıt Sardunya|Pelargonium peltatum|verbena|B|75|k p l
Mine Çiçeği|Verbena hybrida|verbena|B|50|m k p b
Lantana|Lantana camara|lantana|B|60|=#E8536B/#F6C020 Mor=#A86AD0/#F2E27A
Cezayir Menekşesi|Vinca major|besli|B|45|=#7A7FE0/#FFFFFF
Pervane Çiçeği|Catharanthus roseus|besli|B|50|p b f|#C2185B
Floks|Phlox paniculata|floks|B|60|p b m k n
Sürüngen Floks|Phlox subulata|unutmabeni|B|45|=#F08AC0/#C23A7E
Unutmabeni|Myosotis sylvatica|unutmabeni|W|45|v p b|#F6D04D
Hodan|Borago officinalis|yildizsus|W|45|=#5A78E0/#2A2A5E
Platikodon|Platycodon grandiflorus|yildizsus|B|75|v b p|#F2EBC8
Yıldız Yasemin|Trachelospermum jasminoides|yasemin|A|80|=#FFFEF8/#F2E2A2
Yasemin|Jasminum officinale|yasemin|A|75|=#FFFFFF/#F6D04D Pembe=#F8C8D8/#D9668F
Kış Yasemini|Jasminum nudiflorum|altincanak|A|65|=#F9DC40/#E0A818
Ful|Jasminum sambac|gardenya|A|95|=#FFFEFA/#EDE8C8
Hanımeli|Lonicera periclymenum|kokarot|A|65|=#F8E2A0/#E8809A Kırmızı=#E8503A/#F6B020
Begonvil|Bougainvillea glabra|begonvil|A|85|f p b t k m|#FFF6D8
Morsalkım|Wisteria sinensis|morsalkim|A|95|m b p
Akasya|Robinia pseudoacacia|morsalkim|A|70|=#FFFDF2/#E8E2B0
Leylak|Syringa vulgaris|leylak|A|85|l m b p
Kelebek Çalısı|Buddleja davidii|kelebekcalisi|S|60|m p b v
Kartopu|Viburnum opulus|kartopu|A|90|=#EEF4D8/#A9C86A Beyaz=#FFFFFF/#C9DB9A Pembe=#F6C0D0/#D9809A
Ortanca|Hydrangea macrophylla|ball|P|95|m y k l
Salkım Ortanca|Hydrangea paniculata|leylak|A|95|b y p
Bodur Taflan|Euonymus europaeus|kusburnu|A|65|=#EE6A9A/#C2306A
Altın Çanak|Forsythia intermedia|altincanak|A|70|=#F8D020/#E0A010
Kiraz Çiçeği|Prunus serrulata|ikilicicek|A|105|Katmerli Pembe=#F5A9C0/#D05A86 Katmerli Beyaz=#FFFAF6/#F0C0CC
Badem Çiçeği|Prunus dulcis|blossom|A|90|Beyaz=#FFFFFF/#E8A0B4
Erik Çiçeği|Prunus cerasifera|blossom|A|90|=#FCEEF0/#C95C7F
Kayısı Çiçeği|Prunus armeniaca|blossom|A|90|=#FBE0E2/#D05068
Armut Çiçeği|Pyrus communis|blossom|A|85|=#FFFFFC/#8E3A4A
Ayva Çiçeği|Chaenomeles japonica|blossom|A|95|k n b|#F2C23A
Erguvan|Cercis siliquastrum|altincanak|A|85|=#D85AA8/#9E2A78
Manolya|Magnolia soulangeana|manolya|A|130|p b m s
Yıldız Manolya|Magnolia stellata|nilufer|A|130|=#FFFDFB/#E9C7B0
Zakkum|Nerium oleander|ikilicicek|A|70|p b k n
Nar Çiçeği|Punica granatum|nar|A|80|=#E8402B/#C2281C
Portakal Çiçeği|Citrus sinensis|kirec|A|90|=#FFFEFA/#F6D04D
Mandalina Dalı|Citrus reticulata|berry|A|85|=#F6922B/#D9661B
Mersin Çiçeği|Myrtus communis|kirec|A|70|=#FFFCF6/#EBD78A
Acem Borusu|Campsis radicans|klivya|A|75|=#F0602B/#F6A81B
Mum Çiçeği|Chamelaucium uncinatum|mumcicegi|A|65|p b m f
Hoya|Hoya carnosa|hoya|X|90|=#F8D8E0/#C2385A Beyaz=#FFFBF6/#E8A0B0
Açelya|Rhododendron simsii|ikilicicek|B|90|k p b f n
Ormangülü|Rhododendron ponticum|klivya|A|95|Mor=#B07AD8/#7A3FA8 Pembe=#F08AB4/#F2D27A Beyaz=#FFFFFF/#D8E0A0
Süpürge Çalısı|Erica carnea|funda|A|60|p b m
Funda|Calluna vulgaris|funda|A|55|=#C27AC0/#7A3A86
Katırtırnağı|Spartium junceum|acibakla|A|55|=#F8D42A/#F2B81C
Sakız Ağacı Çiçeği|Metrosideros excelsa|igneyastik|A|95|=#D8283A/#F2C23A
Fırça Çalısı|Callistemon citrinus|dari|A|75|=#D9283F/#7A1423
İpek Ağacı|Albizia julibrissin|kokarot|A|80|=#F59AB8/#FFFFFF
Kapari Çiçeği|Capparis spinosa|kokarot|W|60|=#FBF6F8/#A86AB8
Lale|Tulipa gesneriana|tulip|L|75|n e l y Siyah=#3E1530/#1E0818
Papağan Lalesi|Tulipa 'Parrot'|ruffle|L|90|k s m|#5B2E4A
Katmerli Lale|Tulipa 'Double Late'|ranunkulus|L|90|p b k s
İstanbul Lalesi|Tulipa acuminata|tulip|L|95|=#EB5A2E/#F6C83A
Lilyum|Lilium orientalis|lily|L|95|m n o|#F2E2A2
Kaplan Zambağı|Lilium lancifolium|lily|L|95|s p|#3B2412
Mis Zambağı|Lilium candidum|lily|L|100|=#FFFFFC/#F2C840
Kala|Zantedeschia aethiopica|kala|L|100|b s k p t m o Siyah=#3E1428/#E0B040
Amarilis|Hippeastrum hybridum|klivya|L|110|k b p n|#D8E8A0
Alstromerya|Alstroemeria aurea|klivya|L|60|s t p b m k|#8E2A3A
Gloriosa|Gloriosa superba|nerine|X|105|=#E5322D/#F6C83A
Nerine|Nerine bowdenii|nerine|L|85|p k b n
Örümcek Zambağı|Lycoris radiata|nerine|X|95|=#E02B2B/#8E1423 Beyaz=#FFFFFF/#E8E2B0
Klivya|Clivia miniata|klivya|X|95|t s
Agapantus|Agapanthus africanus|agapantus|X|90|v b m
Gün Güzeli|Hemerocallis fulva|lily|B|70|=#F28A35/#C24A12 Sarı=#F8D24A/#D98A1B
Hosta Çiçeği|Hosta plantaginea|hosta|B|60|l b
Süsen|Iris germanica|iris|L|80|p t o Siyah=#2A1A3E/#8E4FB3 Lila=#C9B4EE/#F2B632
Nergis|Narcissus poeticus|nergis|N|60|s b Şair=#FFFFFA/#E8502B Kayısı=#FDF3DC/#F6A878
Çiğdem|Crocus vernus|cigdem|N|50|m b s l|#F07A1B
Safran|Crocus sativus|cigdem|N|80|=#A07AD8/#D8301B
Güz Çiğdemi|Colchicum autumnale|cigdem|N|60|=#E09AD0/#F2C23A
Kardelen|Galanthus nivalis|kardelen|N|55|=#FFFFFF/#6FA04B
Göl Soğanı|Leucojum aestivum|bells|N|60|=#FFFFFC/#8DB36F
Sümbül|Hyacinthus orientalis|hyacinth|N|75|k s n l
Arap Sümbülü|Muscari armeniacum|muskari|N|60|v b m p
Orman Sümbülü|Hyacinthoides non-scripta|hosta|W|60|=#6F78E0/#3F48A8
Mavi Yıldız|Scilla siberica|unutmabeni|N|55|=#4A6FE8/#1F3F91
Ters Lale|Fritillaria imperialis|terslale|N|140|t s k
Damalı Lale|Fritillaria meleagris|kardelen|N|90|=#8E3A66/#5E1F42
Frezya|Freesia refracta|freesia|L|80|k p t v
Glayöl|Gladiolus hortulanus|gladiolus|L|80|t m y n o
Tuberoz|Polianthes tuberosa|sumbulteber|S|85|b p
Süs Soğanı|Allium giganteum|allium|N|100|v s
Çil Soğan|Allium sphaerocephalon|kucuksogan|N|75|=#8C1C5B/#4A0D30 Beyaz=#F6F4E6/#C9D59A
Çöl Zambağı|Eremurus stenophyllus|colzambagi|S|95|s t b p
Fener Çiçeği|Kniphofia uvaria|fenercicegi|S|80|=#E8502B/#F6C020 Sarı=#F8DC4A/#D9D87A
Krokosmiya|Crocosmia crocosmiiflora|kargadelen|S|70|t k s
Phalaenopsis Orkide|Phalaenopsis amabilis|orchid|X|180|n y v o
Simbidyum Orkide|Cymbidium hybridum|simbidyum|X|190|y p b s o
Dendrobyum Orkide|Dendrobium nobile|dendrobyum|X|160|m b p s v
Vanda Orkide|Vanda coerulea|dendrobyum|X|210|=#6C5CE7/#3B2D91 Pembe=#E86AB0/#8E2A6E
Kattleya Orkide|Cattleya labiata|orchid|X|220|=#D98AE0/#8E1F8A Beyaz=#FDFCFA/#C86AC0
Onsidyum Orkide|Oncidium flexuosum|altincubuk|X|170|=#F8D42A/#A8602A
Terlik Orkide|Paphiopedilum insigne|orchid|X|230|=#C9D07A/#7A3A2A
Anadolu Salebi|Orchis anatolica|adacayi|W|120|=#C86AB8/#7A2A78
Antoryum|Anthurium andraeanum|antoryum|X|120|k p b y o t|#F2D04A
Barış Çiçeği|Spathiphyllum wallisii|kala|X|100|=#FBFDF6/#E0E6A0
Cennet Kuşu|Strelitzia reginae|strelitzia|X|150|=#F28C1B/#2A5BAA Beyaz=#F6F6F2/#4A5AA8
Helikonya|Heliconia bihai|heliconia|X|160|k s t p|#F6C020
Zencefil Çiçeği|Alpinia purpurata|zencefil|X|140|k p b
Meşale Zencefili|Etlingera elatior|protea|X|180|=#E0405A/#FFE27A
Protea|Protea cynaroides|protea|X|180|p k b y|#8B5A3C
İğne Yastığı Protea|Leucospermum cordifolium|igneyastik|X|170|t s k|#F6C020
Lökadendron|Leucadendron salignum|enginar|X|120|=#B0403A/#E8C24A Yeşil=#B8D070/#E8D060
Banksiya|Banksia speciosa|dari|X|150|=#F2B83A/#C27A1B
Bruniya|Brunia albiflora|bruniya|Y|90|=#C9D0C0/#8A9A88 Beyaz=#F6F4EC/#D5CDB8
Kanguru Pençesi|Anigozanthos flavidus|kargadelen|X|120|=#C2402B/#6E8A2A Sarı=#F2D03A/#8DA03A
Plumerya|Plumeria rubra|plumerya|X|110|b p s k|#F6C020
İksora|Ixora coccinea|iksora|X|75|k s p t
Yıldız Pentas|Pentas lanceolata|verbena|B|55|k p b l
Tibuşina|Tibouchina urvilleana|besli|X|80|=#7A3AC0/#F2D8F0
Alamanda|Allamanda cathartica|plumerya|X|85|=#F8D22A/#E89A18
Çöl Gülü|Adenium obesum|besli|X|110|k p b|#FFF6D8
Mavi Zencefil|Dichorisandra thyrsiflora|sebboy|X|110|=#5A4AC8/#2B2480
Lotus|Nelumbo nucifera|lotus|X|150|p b s k
Nilüfer|Nymphaea|nilufer|X|140|p b s v m k|#F6D04D
Küpe Çiçeği|Fuchsia magellanica|kupe|B|70|=#E0305C/#6A2C91 Beyaz=#F06A8E/#FFFFFF Pembe=#F29AB8/#D6457A
Kalp Çiçeği|Lamprocapnos spectabilis|kalpli|B|95|p b k|#FFFFFF
Çan Çiçeği|Campanula medium|canci|S|75|m p b v
Yüksükotu|Digitalis purpurea|yuksukotu|S|80|p b s m n
Aslanağzı|Antirrhinum majus|aslanagzi|S|60|k s p b t m n
Şebboy|Matthiola incana|sebboy|S|65|p b m l s k
Acı Bakla (Lupen)|Lupinus polyphyllus|acibakla|S|75|m p s k v b
Adaçayı|Salvia nemorosa|adacayi|S|50|m k p v
Ateş Çiçeği|Salvia splendens|adacayi|B|50|=#E0281B/#8E1010
Veronika|Veronica spicata|veronika|S|55|v p b m
Liatris|Liatris spicata|liatris|S|65|m b
Kedi Nanesi|Nepeta faassenii|nane|S|45|=#9F9FE8/#5E5AB8
Kekik Çiçeği|Thymus vulgaris|nane|W|40|=#E0A8D8/#9A5A98
Nane Çiçeği|Mentha spicata|nane|W|40|=#D0C0EE/#7A68A8
Biberiye|Salvia rosmarinus|funda|Y|45|=#9FB4EC/#5A78B8
Lavanta|Lavandula angustifolia|lavender|S|60|p v Koyu=#7A52C0/#46248E
Astilbe|Astilbe arendsii|astilbe|S|65|p b k m
Hezaren Sümbülü|Verbascum phoeniceum|sigirkuyrugu|W|55|m p|#F2C23A
Sığırkuyruğu|Verbascum thapsus|sigirkuyrugu|W|50|=#F8D84C/#C2570C
Yer Yılanyastığı|Acanthus mollis|yuksukotu|S|75|=#F0E6F2/#8E5A9A
Penstemon|Penstemon barbatus|yuksukotu|S|65|k v|#FFFFFF
Lobelya|Lobelia erinus|limonyum|B|45|v m b
Molucella|Moluccella laevis|molucella|Y|70|=#A9D07A/#7FAE5B
Horoz İbiği|Celosia cristata|celosia|B|65|s m b
Tüylü Horoz İbiği|Celosia plumosa|tuylucelosia|S|60|k s t p m
Amarant|Amaranthus caudatus|amarant|S|70|=#B0204A/#6E1030 Yeşil=#B8D070/#7F9F48
Altınçubuk|Solidago canadensis|altincubuk|Y|50|=#F6C700/#C29A00
Statis|Limonium sinuatum|statis|Y|50|m p b s v
Limonyum|Limonium latifolium|limonyum|Y|50|l b p
Bebek Nefesi|Gypsophila paniculata|baby|Y|60|s l
Gaura|Oenothera lindheimeri|gaura|B|50|p b
Civanperçemi|Achillea millefolium|civanpercemi|W|55|s b p k
Yabani Havuç Çiçeği|Daucus carota|ammi|W|50|=#FFFFFF/#C9DB9A Bordo=#7A2438/#4A101E
Dereotu Çiçeği|Anethum graveolens|ammi|W|45|=#E8DC4A/#8DB36F
Rezene Çiçeği|Foeniculum vulgare|ammi|W|45|=#F2D83A/#6FA05B
Mürver Çiçeği|Sambucus nigra|ammi|A|55|=#FFFBEA/#E9DB9A
Dam Koruğu|Sedum telephium|damkorugu|U|60|p k b
Kraspedya|Craspedia globosa|kraspedya|Y|60|=#F6C700/#E0A526
Top Diken|Echinops ritro|topdiken|W|75|v b
Deve Dikeni|Eryngium planum|eryngium|W|75|Mor=#8E7AD0/#4A3A8E Gümüş=#D5DCE0/#93A0A8
Kenger|Cirsium vulgare|kenger|W|60|=#B0509A/#7A2A6E
Meryemana Dikeni|Silybum marianum|kenger|W|60|=#D06AC0/#8E2A86
Enginar Çiçeği|Cynara scolymus|enginar|W|85|=#8DA86A/#8E63A0
Yonca Çiçeği|Trifolium pratense|yonca|W|40|=#D070A8/#A04A80 Beyaz=#FBFBF0/#C9DB9A
Kızıl Yonca|Trifolium incarnatum|yonca|W|40|=#C2202E/#7A1018
Küre Amarant|Gomphrena globosa|yonca|B|55|m k p b
İpek Otu|Asclepias tuberosa|ipekotu|W|60|t p
Kilyoz (Kleome)|Cleome hassleriana|kokarot|B|60|p b m
Kalanşo|Kalanchoe blossfeldiana|kalanso|U|65|k s p t b
Ekeverya|Echeveria elegans|sukulent|U|70|=#A9C7B0/#D98AA5 Mor=#B79BC0/#7A4F8E Mavi=#A8C4D0/#6E98B0 Pembe=#E8B4B8/#C2607A
Damkoruğu Rozeti|Sempervivum tectorum|sukulent|U|60|=#8DB36F/#8E2A3E
Aeonyum|Aeonium arboreum|sukulent|U|80|=#5A2438/#2E0E1C Yeşil=#B0D080/#6FA05B
Kaktüs Çiçeği|Echinopsis oxygona|kaktus|U|85|p b k s t m|#F6D04D
Yılbaşı Kaktüsü|Schlumbergera truncata|kaktus|U|75|=#E8306A/#FFFFFF
Aloe Çiçeği|Aloe vera|fenercicegi|U|70|=#F29A3A/#F6CE5A
Buz Çiçeği|Delosperma cooperi|aster|U|50|=#E85AC0/#FFF6D0
Aslan Kulağı|Portulaca grandiflora|ranunkulus|U|45|f s t b
Süs Lahanası|Brassica oleracea|lahana|B|70|=#C86DA8/#8E3A7E Beyaz=#FAF6E0/#E0E6B0
Atatürk Çiçeği|Euphorbia pulcherrima|yildizsus|X|95|=#D9283F/#F2C23A Beyaz=#FDFAEC/#E8D060 Pembe=#F4A6A8/#F2C23A
Pampas Otu|Cortaderia selloana|pampas|Y|90|Doğal=#D9C09A/#A98A5E Gri=#CFCBC6/#98928C Bordo=#8E3A48/#5A1C28
Buğday|Triticum aestivum|wheat|Y|60|Yeşil=#A9C070/#6F8F3F
Arpa Başağı|Hordeum vulgare|wheat|Y|60|=#E8D9A0/#BBA565
Tavşan Kuyruğu|Lagurus ovatus|tavsankuyrugu|Y|65|=#F3EADB/#D9C9A8 Pembe=#F2C0CC/#D98AA0
Darı Başağı|Setaria italica|dari|Y|55|=#C9D08A/#8DA05A Kızıl=#B0603A/#6E2E1C
Söğüt Kedicikleri|Salix discolor|sogut|A|75|=#D5D2CC/#8E8A86
Fener Dalı (Altın Kilit)|Physalis alkekengi|altinkilit|A|80|=#F2742B/#E0501B
Kuşburnu Dalı|Rosa canina|kusburnu|A|65|=#E0452B/#A0281C
Hiperikum|Hypericum androsaemum|berry|A|65|p y b Kahve=#8E4A32/#54241A
İnci Meyvesi|Symphoricarpos albus|berry|A|70|=#FBF9F2/#D8D2C4 Pembe=#F0A0BC/#C8608A
Pırnal Dalı|Ilex aquifolium|cobanpuskulu|A|75|=#4F8F4B/#1F4A2A
Pamuk|Gossypium hirsutum|cotton|Y|85|Krem=#F6EBD6/#8A6B4A
Zeytin Dalı|Olea europaea|zeytin|Y|50|=#9DB38A/#5E7A4A
Şimşir|Buxus sempervirens|simsir|Y|40|=#6FA05B/#3F6F3B
Sarmaşık|Hedera helix|sarmasik|Y|40|=#5E9150/#2F5A33
Mersin Dalı|Myrtus communis|mersin|Y|45|=#6FA05B/#3F6F3B
Defne Dalı|Laurus nobilis|mersin|Y|45|=#5F8F4B/#2F5A2B
Çam Dalı|Pinus sylvestris|cam|Y|45|=#5E8F5B/#2F5A3B Mavi=#8FB0B8/#4F7888
Dişli Eğrelti Dalı|Polypodium|sedir|Y|45|=#7FA06B/#4B7048
Palmiye Yaprağı|Dypsis lutescens|palmiye|Y|55|=#6FA85B/#3B7036 Kuru=#D9BE8A/#A8864E
Deve Tabanı|Monstera deliciosa|monstera|Y|60|=#4F8F4B/#245A30
Okaliptüs|Eucalyptus cinerea|leaf|Y|60|Mavi=#A8C4CC/#6E98A4 Kızıl=#B88A80/#7E4E48
`;
const slug=s=>s.toLocaleLowerCase('tr-TR').replace(/[ıİ]/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
export const LISTE=[],TURLER=[];
for(const L of SATIR.trim().split('\n')){const[tur,latin,sekil,kat,fiyat,renk,orta]=L.split('|');let ilk=1;
  const p=renk.split(/(?<=#[0-9A-F]{6}) +|(?<=^|\s)([a-z])(?=\s|$)/).filter(x=>x&&x.trim()).map(x=>x.trim());
  for(const x of p){let ad,a,b;if(/^[a-z]$/.test(x)){if(!R[x])throw Error('renk '+x+' '+tur);[ad,a,b]=R[x];if(orta)b=orta}else{const m=/^(.*)=(#[0-9A-F]{6})\/(#[0-9A-F]{6})$/.exec(x);if(!m)throw Error(tur+' -> '+x);[,ad,a,b]=m}
    const n=ad?ad+' '+tur:tur;LISTE.push([n,sekil,a,b,K[kat],+fiyat,'f_'+slug(n),latin]);if(ilk){TURLER.push([tur,latin,sekil,a,b,K[kat],+fiyat]);ilk=0}}}
// Düzenleme ekranındaki "çizim türü" listesine eklenen adlar
export const SEKIL_ADLARI=Object.entries({pompon:'Pompon',orumcek:'Örümcek kasımpatı',zinya:'Zinya',kadife:'Kadife çiçeği',aynisafa:'Aynısafa',aster:'Aster',ekinezya:'Ekinezya',gayret:'Gayret çiçeği',rudbekya:'Rudbekya',gazanya:'Gazanya',noelgulu:'Noel gülü',petunya:'Petunya',pansy:'Hercai menekşe',cuha:'Çuha çiçeği',besli:'Beş yapraklı çiçek',plumerya:'Plumerya',yabangulu:'Yabani gül',kamelya:'Kamelya',gardenya:'Gardenya',ranunkulus:'Ranunkulus',nilufer:'Su nilüferi',manolya:'Manolya',nergis:'Nergis',cigdem:'Çiğdem',akasma:'Akasma',carkifelek:'Çarkıfelek',peygamber:'Peygamber çiçeği',skabiyoz:'Skabiyoz',corekotu:'Çörek otu çiçeği',olmez:'Ölmez çiçek',kenger:'Kenger',protea:'Protea',igneyastik:'İğne yastığı',edelvays:'Edelvays',sukulent:'Sukulent',lahana:'Süs lahanası',kaktus:'Kaktüs çiçeği',karahindiba:'Karahindiba',enginar:'Enginar çiçeği',siklamen:'Siklamen',haseki:'Haseki küpesi',kala:'Kala',antoryum:'Antoryum',strelitzia:'Cennet kuşu',yildizsus:'Yıldız çiçek',muskari:'Arap sümbülü',aslanagzi:'Aslanağzı',liatris:'Liatris',veronika:'Veronika',adacayi:'Adaçayı',acibakla:'Lupen',yuksukotu:'Yüksükotu',canci:'Çan çiçeği',sebboy:'Şebboy',sumbulteber:'Tuberoz',astilbe:'Astilbe',tuylucelosia:'Tüylü horoz ibiği',leylak:'Leylak',kelebekcalisi:'Kelebek çalısı',morsalkim:'Morsalkım',colzambagi:'Çöl zambağı',fenercicegi:'Fener çiçeği',altincubuk:'Altınçubuk',amarant:'Amarant',funda:'Funda',gulhatmi:'Hatmi',hosta:'Hosta',kalpli:'Kalp çiçeği',molucella:'Molucella',statis:'Statis',tavsankuyrugu:'Tavşan kuyruğu',dari:'Darı başağı',zencefil:'Zencefil çiçeği',simbidyum:'Simbidyum',dendrobyum:'Dendrobyum',sigirkuyrugu:'Sığırkuyruğu',nane:'Nane çiçeği',kargadelen:'Krokosmiya',kucuksogan:'Çil soğan',agapantus:'Agapantus',sardunya:'Sardunya',hussunuyusuf:'Hüsnüyusuf',civanpercemi:'Civanperçemi',ammi:'Yabani havuç çiçeği',kraspedya:'Kraspedya',kartopu:'Kartopu',lantana:'Lantana',verbena:'Mine çiçeği',yonca:'Yonca',topdiken:'Top diken',iksora:'İksora',kalanso:'Kalanşo',nerine:'Nerine',klivya:'Klivya',hoya:'Hoya',damkorugu:'Dam koruğu',floks:'Floks',bruniya:'Bruniya',kokarot:'Kleome',ipekotu:'İpek otu',ikilicicek:'Katmerli dal çiçeği',altincanak:'Altın çanak',kusburnu:'Kuşburnu',mumcicegi:'Mum çiçeği',yasemin:'Yasemin',begonvil:'Begonvil',sogut:'Söğüt',altinkilit:'Fener dalı',nar:'Nar çiçeği',kirec:'Portakal çiçeği',zeytin:'Zeytin dalı',simsir:'Şimşir',sarmasik:'Sarmaşık',mersin:'Mersin dalı',cobanpuskulu:'Pırnal',cam:'Çam dalı',sedir:'Dişli eğrelti',limonyum:'Limonyum',unutmabeni:'Unutmabeni',kucukpapatya:'Sprey papatya',gaura:'Gaura',palmiye:'Palmiye',monstera:'Deve tabanı',heliconia:'Helikonya',kupe:'Küpe çiçeği',kardelen:'Kardelen',terslale:'Ters lale'});
