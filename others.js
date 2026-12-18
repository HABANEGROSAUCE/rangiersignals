/* RANGIERSIGNALS – Signale, die vor allem für andere gelten (Tf, Fdl, Zugfahrten).
   Nur zum Nachschlagen: Bedeutung wortgetreu aus DB Ril 301 (INB 2027), automatisch aus dem PDF gelesen. */
const OTHERS = [
{
"id": "Hp",
"name": "Hauptsignale (Hp)",
"list": [
{
"code": "Hp 1",
"name": "",
"meaning": "Fahrt.",
"p": 22
},
{
"code": "Hp 2",
"name": "",
"meaning": "Langsamfahrt.",
"p": 23
}
]
},
{
"id": "Ks",
"name": "Kombinationssignale (Ks)",
"list": [
{
"code": "Ks 1",
"name": "",
"meaning": "Fahrt",
"p": 26
},
{
"code": "Ks 2",
"name": "",
"meaning": "Halt erwarten.",
"p": 26
}
]
},
{
"id": "Hl",
"name": "Lichtsignale (Hl, DV 301)",
"list": [
{
"code": "Hl 1",
"name": "",
"meaning": "Fahrt mit Höchstgeschwindigkeit.",
"p": 28
},
{
"code": "Hl 2",
"name": "",
"meaning": "Fahrt mit 100 km/h, dann mit Höchstgeschwindigkeit.",
"p": 28
},
{
"code": "Hl 3a",
"name": "",
"meaning": "Fahrt mit 40 km/h, dann mit Höchstgeschwindigkeit.",
"p": 28
},
{
"code": "Hl 3b",
"name": "",
"meaning": "Fahrt mit 60 km/h, dann mit Höchstgeschwindigkeit.",
"p": 29
},
{
"code": "Hl 4",
"name": "",
"meaning": "Höchstgeschwindigkeit auf 100 km/h ermäßigen.",
"p": 29
},
{
"code": "Hl 5",
"name": "",
"meaning": "Fahrt mit 100 km/h.",
"p": 29
},
{
"code": "Hl 6a",
"name": "",
"meaning": "Fahrt mit 40 km/h, dann mit 100 km/h.",
"p": 30
},
{
"code": "Hl 6b",
"name": "",
"meaning": "Fahrt mit 60 km/h, dann mit 100 km/h.",
"p": 30
},
{
"code": "Hl 7",
"name": "",
"meaning": "Höchstgeschwindigkeit auf 40 km/h (60 km/h) ermäßigen.",
"p": 30
},
{
"code": "Hl 8",
"name": "",
"meaning": "Geschwindigkeit 100 km/h auf 40 km/h (60 km/h) ermäßigen.",
"p": 31
},
{
"code": "Hl 9a",
"name": "",
"meaning": "Fahrt mit 40 km/h, dann mit 40 km/h (60 km/h).",
"p": 31
},
{
"code": "Hl 9b",
"name": "",
"meaning": "Fahrt mit 60 km/h, dann mit 40 km/h (60 km/h).",
"p": 31
},
{
"code": "Hl 10",
"name": "",
"meaning": "„Halt“ erwarten.",
"p": 32
},
{
"code": "Hl 11",
"name": "",
"meaning": "Geschwindigkeit 100 km/h ermäßigen, „Halt“ erwarten.",
"p": 32
},
{
"code": "Hl 12a",
"name": "",
"meaning": "Geschwindigkeit 40 km/h ermäßigen, „Halt“ erwarten.",
"p": 32
},
{
"code": "Hl 12b",
"name": "",
"meaning": "Geschwindigkeit 60 km/h ermäßigen, „Halt“ erwarten.",
"p": 33
}
]
},
{
"id": "Sv",
"name": "Signalverbindungen (Sv)",
"list": [
{
"code": "Sv 0",
"name": "",
"meaning": "Zughalt! Weiterfahrt auf Sicht.",
"p": 36
},
{
"code": "Sv 1",
"name": "",
"meaning": "Fahrt! Fahrt erwarten.",
"p": 36
},
{
"code": "Sv 2",
"name": "",
"meaning": "Fahrt! Halt erwarten.",
"p": 37
},
{
"code": "Sv 3",
"name": "",
"meaning": "Fahrt! Langsamfahrt erwarten.",
"p": 37
},
{
"code": "Sv 4",
"name": "",
"meaning": "Langsamfahrt! Fahrt erwarten.",
"p": 38
},
{
"code": "Sv 5",
"name": "",
"meaning": "Langsamfahrt! Langsamfahrt erwarten.",
"p": 38
},
{
"code": "Sv 6",
"name": "",
"meaning": "Langsamfahrt! Halt erwarten.",
"p": 39
}
]
},
{
"id": "Vr",
"name": "Vorsignale (Vr)",
"list": [
{
"code": "Vr 0",
"name": "",
"meaning": "Halt erwarten.",
"p": 40
},
{
"code": "Vr 1",
"name": "",
"meaning": "Fahrt erwarten.",
"p": 42
},
{
"code": "Vr 2",
"name": "",
"meaning": "Langsamfahrt erwarten.",
"p": 43
},
{
"code": "Vr 1/2",
"name": "(DV 301)",
"meaning": "Fahrt oder Langsamfahrt erwarten.",
"p": 45
}
]
},
{
"id": "Zs",
"name": "Zusatzsignale (Zs)",
"list": [
{
"code": "Zs 1",
"name": "Ersatzsignal",
"meaning": "Am Signal Hp 0 oder am gestörten Lichthauptsignal ohne schriftlichen Befehl vorbeifahren.",
"p": 46
},
{
"code": "Zs 2",
"name": "Richtungsanzeiger",
"meaning": "Die Fahrstraße führt in die angezeigte Richtung.",
"p": 47
},
{
"code": "Zs 2v",
"name": "Richtungsvoranzeiger",
"meaning": "Richtungsanzeiger (Zs 2) erwarten.",
"p": 47
},
{
"code": "Zs 3",
"name": "Geschwindigkeitsanzeiger",
"meaning": "Die durch die Kennziffer angezeigte Geschwindigkeit darf vom Signal ab im anschließenden Weichenbereich nicht überschritten werden.",
"p": 48
},
{
"code": "Zs 3v",
"name": "Geschwindigkeitsvoranzeiger",
"meaning": "Geschwindigkeitsanzeiger (Zs 3) erwarten",
"p": 49
},
{
"code": "Zs 6",
"name": "Gegengleisanzeiger",
"meaning": "Der Fahrweg führt in das Streckengleis entgegen der gewöhnlichen Fahrtrichtung.",
"p": 50
},
{
"code": "Zs 7",
"name": "Vorsichtsignal",
"meaning": "Am Signal Hp 0 oder am gestörten Lichthauptsignal ohne schriftlichen Befehl vorbeifahren! Weiterfahrt auf Sicht.",
"p": 51
},
{
"code": "Zs 8",
"name": "Gegengleisfahrt-Ersatzsignal",
"meaning": "Am Halt zeigenden oder gestörten Hauptsignal vorbeifahren, der Fahrweg führt in das Streckengleis entgegen der gewöhnlichen Fahrtrichtung.",
"p": 51
},
{
"code": "Zs 9",
"name": "Bahnübergangstafel (Bü-Tafel) (DV 301)",
"meaning": "Nach dem zulässigen Vorbeifahren an dem Halt zeigenden oder gestörten Lichthauptsignal Halt vor dem Bahnübergang! Weiterfahrt nach Sicherung.",
"p": 52
},
{
"code": "Zs 10",
"name": "Endesignal (DS 301)",
"meaning": "Ende der Geschwindigkeitsbeschränkung.",
"p": 53
},
{
"code": "Zs 12",
"name": "M-Tafel",
"meaning": "Am Halt zeigenden oder gestörten Hauptsignal auf mündlichen oder fernmündlichen Auftrag vorbeifahren.",
"p": 54
},
{
"code": "Zs 13",
"name": "Stumpfgleis- und Frühhaltanzeiger",
"meaning": "Fahrt in ein Stumpfgleis oder in ein Gleis mit verkürztem Einfahrweg.",
"p": 54
}
]
},
{
"id": "Ts",
"name": "Signale für Schiebelokomotiven und Sperrfahrten (Ts)",
"list": [
{
"code": "Ts 1",
"name": "",
"meaning": "Nachschieben einstellen.",
"p": 57
},
{
"code": "Ts 2",
"name": "",
"meaning": "Halt für zurückkehrende Schiebelokomotiven und Sperrfahrten.",
"p": 57
},
{
"code": "Ts 3",
"name": "",
"meaning": "Weiterfahrt für zurückkehrende Schiebelokomotiven und Sperrfahrten.",
"p": 58
}
]
},
{
"id": "Lf",
"name": "Langsamfahrsignale (Lf)",
"list": [
{
"code": "Lf 1",
"name": "Langsamfahrscheibe",
"meaning": "Es folgt eine vorübergehende Langsamfahrstelle, auf der Geschwindigkeit nicht überschritten werden darf.",
"p": 60
},
{
"code": "Lf 1/2",
"name": "Langsamfahrbeginnscheibe (DV 301)",
"meaning": "Auf dem am Signal beginnenden, in der Regel durch eine Endscheibe begrenzten Gleisabschnitt darf die angezeigte Geschwindigkeit nicht überschritten werden.",
"p": 62
},
{
"code": "Lf 2",
"name": "Anfangscheibe",
"meaning": "Anfang der vorübergehenden Langsamfahrstelle.",
"p": 63
},
{
"code": "Lf 3",
"name": "Endscheibe",
"meaning": "Ende der vorübergehenden Langsamfahrstelle.",
"p": 64
},
{
"code": "Lf 4",
"name": "Geschwindigkeitstafel (DS 301)",
"meaning": "Es folgt eine ständige Langsamfahrstelle, auf der die angezeigte Geschwindigkeit nicht überschritten werden darf.",
"p": 64
},
{
"code": "Lf 5",
"name": "Anfangtafel (DS 301)",
"meaning": "Die auf der Geschwindigkeitstafel (Lf 4) angezeigte Geschwindigkeitsbeschränkung muss durchgeführt sein.",
"p": 65
},
{
"code": "Lf 6",
"name": "Geschwindigkeits-Ankündesignal",
"meaning": "Ein Geschwindigkeitssignal (Lf 7) ist zu erwarten.",
"p": 66
},
{
"code": "Lf 7",
"name": "Geschwindigkeitssignal",
"meaning": "Die angezeigte Geschwindigkeit darf vom Signal ab nicht überschritten werden.",
"p": 68
},
{
"code": "Lf 4",
"name": "Geschwindigkeitstafel (DV 301)",
"meaning": "Die angezeigte Geschwindigkeit darf nicht überschritten werden.",
"p": 69
},
{
"code": "Lf 5",
"name": "Eckentafel (DV 301)",
"meaning": "Die durch das Signal Lf 4 angezeigte Geschwindigkeitsbeschränkung muss durchgeführt sein.",
"p": 71
}
]
},
{
"id": "Zp",
"name": "Signale für das Zugpersonal (Zp)",
"list": [
{
"code": "Zp 1",
"name": "Achtungssignal",
"meaning": "Achtung.",
"p": 93
},
{
"code": "Zp 2",
"name": "",
"meaning": "Handbremsen mäßig anziehen.",
"p": 94
},
{
"code": "Zp 3",
"name": "",
"meaning": "Handbremsen stark anziehen.",
"p": 94
},
{
"code": "Zp 4",
"name": "",
"meaning": "Handbremsen lösen.",
"p": 94
},
{
"code": "Zp 9",
"name": "",
"meaning": "Abfahren.",
"p": 98
},
{
"code": "Zp 10",
"name": "Türschließauftrag",
"meaning": "Türen schließen.",
"p": 99
},
{
"code": "Zp 12",
"name": "",
"meaning": "Grenzzeichenfrei.",
"p": 100
}
]
},
{
"id": "El",
"name": "Fahrleitungssignale (El)",
"list": [
{
"code": "El 3",
"name": "„Bügel ab“-Ankündesignal",
"meaning": "Signal „Bügel ab“ erwarten.",
"p": 106
},
{
"code": "El 4",
"name": "„Bügel ab“-Signal",
"meaning": "Bügel ab.",
"p": 106
},
{
"code": "El 5",
"name": "„Bügel an“-Signal",
"meaning": "Bügel an.",
"p": 107
}
]
},
{
"id": "Zg",
"name": "Signale an Zügen (Zg)",
"list": [
{
"code": "Zg 1",
"name": "Spitzensignal",
"meaning": "Kennzeichnung der Zugspitze.",
"p": 109
},
{
"code": "Zg 2",
"name": "Schlusssignal",
"meaning": "Kennzeichnung des Zugschlusses.",
"p": 110
}
]
},
{
"id": "Ro",
"name": "Rottenwarnsignale (Ro)",
"list": [
{
"code": "Ro 1",
"name": "",
"meaning": "Vorsicht! Im Nachbargleis nähern sich Fahrzeuge.",
"p": 114
},
{
"code": "Ro 2",
"name": "",
"meaning": "Arbeitsgleise räumen.",
"p": 114
},
{
"code": "Ro 3",
"name": "",
"meaning": "Arbeitsgleise schnellstens räumen.",
"p": 114
},
{
"code": "Ro 4",
"name": "Fahnenschild",
"meaning": "Kennzeichnung der Gleisseite, nach der beim Ertönen der Rottenwarnsignale Ro 2 und Ro 3 die Arbeitsgleise zu räumen sind.",
"p": 115
},
{
"code": "Ro 5",
"name": "",
"meaning": "Gefahrenraum räumen und meiden",
"p": 115
},
{
"code": "Ro 6",
"name": "",
"meaning": "Gefahrenraum schnellstens räumen",
"p": 115
}
]
},
{
"id": "Ne",
"name": "Nebensignale (Ne)",
"list": [
{
"code": "Ne 1",
"name": "Trapeztafel",
"meaning": "Kennzeichnung der Stelle, wo bestimmte Züge vor einer Betriebsstelle zu halten haben.",
"p": 116
},
{
"code": "Ne 2",
"name": "Vorsignaltafel",
"meaning": "Kennzeichnung des Standorts eines Vorsignals.",
"p": 117
},
{
"code": "Ne 3",
"name": "Vorsignalbaken",
"meaning": "Ein Vorsignal ist zu erwarten.",
"p": 120
},
{
"code": "Ne 4",
"name": "Schachbretttafel",
"meaning": "Das Hauptsignal steht – abweichend von der Regel – an einem anderen Standort.",
"p": 122
},
{
"code": "Ne 5",
"name": "Haltetafel",
"meaning": "Kennzeichnung des Halteplatzes der Zugspitze bei planmäßig haltenden Zügen.",
"p": 123
},
{
"code": "Ne 6",
"name": "Haltepunkttafel",
"meaning": "Ein Haltepunkt ist zu erwarten.",
"p": 124
},
{
"code": "Ne 7",
"name": "Schneepflugtafel",
"meaning": "a) Pflugschar heben. b) Pflugschar senken",
"p": 125
},
{
"code": "Ne 12",
"name": "Ankündigungsbake",
"meaning": "Überwachungssignal einer Rückfallweiche beachten.",
"p": 126
},
{
"code": "Ne 13",
"name": "",
"meaning": "Signal Ne 13a: Die Rückfallweiche ist gegen die Spitze befahrbar. Signal Ne 13b: Die Rückfallweiche ist gegen die Spitze nicht befahrbar, vor der Weiche halten",
"p": 126
},
{
"code": "Ne 14",
"name": "ETCS-Halt-Tafel (ETCS Stop marker)",
"meaning": "Halt für Züge in ETCS-Betriebsart SR.",
"p": 128
}
]
},
{
"id": "Bü",
"name": "Signale für Bahnübergänge (Bü)",
"list": [
{
"code": "Bü 0",
"name": "",
"meaning": "Halt vor dem Bahnübergang! Weiterfahrt nach Sicherung.",
"p": 134
},
{
"code": "Bü 1",
"name": "",
"meaning": "Der Bahnübergang darf befahren werden.",
"p": 136
},
{
"code": "Bü 2",
"name": "Rautentafel",
"meaning": "Ein Überwachungssignal ist zu erwarten.",
"p": 138
},
{
"code": "Bü 3",
"name": "Merktafel (DS 301)",
"meaning": "Kennzeichnung des Einschaltpunktes von Blinklichtern oder Lichtzeichen mit Fernüberwachung.",
"p": 140
},
{
"code": "Bü 4",
"name": "Pfeiftafel",
"meaning": "Etwa 3 Sekunden lang pfeifen!",
"p": 143
},
{
"code": "Bü 5",
"name": "Läutetafel",
"meaning": "Es ist zu läuten.",
"p": 145
}
]
},
{
"id": "So",
"name": "Sonstige Signale (So, DV 301)",
"list": [
{
"code": "So 1",
"name": "Endtafel (DV 301)",
"meaning": "Fahren auf Sicht beenden.",
"p": 129
},
{
"code": "So 19",
"name": "Hauptsignalbaken (DV 301)",
"meaning": "Ein Hauptsignal ist zu erwarten.",
"p": 129
},
{
"code": "So 106",
"name": "Kreuztafel (DV 301)",
"meaning": "Bei fehlendem Vorsignal wird angezeigt, dass ein Hauptsignal zu erwarten ist.",
"p": 130
},
{
"code": "So 15",
"name": "Warntafel – (DV 301)",
"meaning": "Überwachungssignal beachten.",
"p": 139
},
{
"code": "So 14",
"name": "Merkpfahl (DV 301)",
"meaning": "Kennzeichnung des Einschaltpunktes von Blinklichtern.",
"p": 140
}
]
},
{
"id": "Pf",
"name": "Pfeiftafel (Pf, DV 301)",
"list": [
{
"code": "Pf 2",
"name": "Pfeiftafel vor Bahnübergängen (DV 301)",
"meaning": "Zweimal pfeifen!",
"p": 144
}
]
},
{
"id": "Sk",
"name": "Sk-Signale",
"list": [
{
"code": "Sk 1",
"name": "",
"meaning": "Fahrt (Sk-Hauptsignal), Fahrt erwarten (Sk-Vorsignal), Fahrt, Fahrt erwarten (Sk-Haupt-/Vorsignal).",
"p": 155
},
{
"code": "Sk 2",
"name": "",
"meaning": "Halt erwarten (Sk-Vorsignal), Fahrt, Halt erwarten (Sk-Haupt-/Vorsignal).",
"p": 155
}
]
}
];
