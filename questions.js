const QUESTIONS = [
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welches Ziel verfolgt die Weiterbildung nach § 1 der Weiterbildungsordnung der Ärztekammer Mecklenburg-Vorpommern?",
    "options": {
      "A": "Sie bereitet auf die Zulassung zur vertragsärztlichen Versorgung nach dem Sozialgesetzbuch vor.",
      "B": "Sie sichert die Qualität der ärztlichen Versorgung durch geregelten Erwerb festgelegter Kompetenzen.",
      "C": "Sie vermittelt vertiefte Kenntnisse für eine wissenschaftliche Laufbahn an einer Universität.",
      "D": "Sie regelt die Vergütung von Ärzten in Weiterbildung nach einheitlichen Tarifstufen der Kammer und der Krankenhäuser."
    },
    "answer": "B",
    "explanation": "Die Weiterbildung dient der Qualitätssicherung der Patientenversorgung, indem Kompetenzen geordnet und nachprüfbar erworben werden. Vergütung und Kassenzulassung sind andere Rechtsbereiche, und eine wissenschaftliche Laufbahn ist kein Ziel der Ordnung.",
    "id": 1
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was beschreibt ein Gebiet im Sinne der Weiterbildungsordnung?",
    "options": {
      "A": "Eine Fachrichtung, die erst nach Abschluss eines zugehörigen Schwerpunktes erworben werden darf.",
      "B": "Eine regionale Zuständigkeit der Ärztekammer für die Anerkennung ärztlicher Bezeichnungen, die jährlich neu festgelegt wird.",
      "C": "Einen Abrechnungsbereich der Kassenärztlichen Vereinigung für gleichartige fachärztliche Leistungen.",
      "D": "Einen abgegrenzten Teil der Medizin, für den eine Facharztkompetenz mit festgelegten Inhalten erworben wird."
    },
    "answer": "D",
    "explanation": "Ein Gebiet ist ein definierter Ausschnitt der Medizin, in dem die Facharztkompetenz erworben wird. Der Schwerpunkt baut auf dem Gebiet auf und nicht umgekehrt, und mit Abrechnung oder regionaler Zuständigkeit hat der Begriff nichts zu tun.",
    "id": 2
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wie unterscheidet sich ein Schwerpunkt von einem Gebiet?",
    "options": {
      "A": "Er vertieft eine Spezialisierung innerhalb eines Gebietes und baut auf der Facharztkompetenz auf.",
      "B": "Er ist eine Fachkunde, die nach dem Strahlenschutzrecht für Röntgenverfahren nachzuweisen ist.",
      "C": "Er ist eine eigenständige Bezeichnung, die ohne vorherige Facharztanerkennung erworben werden darf.",
      "D": "Er ist ein zeitlich befristeter Weiterbildungsabschnitt bei einer zweiten Weiterbildungsstätte."
    },
    "answer": "A",
    "explanation": "Ein Schwerpunkt spezialisiert innerhalb eines Gebietes und setzt die Facharztanerkennung voraus. Er ist weder ein Abschnitt bei einer anderen Stätte noch eine gesetzlich vorgeschriebene Fachkunde.",
    "id": 3
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was ist eine Zusatz-Weiterbildung?",
    "options": {
      "A": "Eine zusätzliche Qualifikation neben oder nach einem Gebiet, die zum Führen einer eigenen Bezeichnung berechtigt.",
      "B": "Ein Wahlteil der Facharztprüfung, den der Prüfungsausschuss je Kandidat gesondert festlegt, sofern die Zulassung vorliegt.",
      "C": "Eine Genehmigung der Kassenärztlichen Vereinigung zur Abrechnung besonderer Leistungen in der Praxis.",
      "D": "Die Wiederholung eines nicht anerkannten Weiterbildungsabschnittes bei derselben Weiterbildungsstätte."
    },
    "answer": "A",
    "explanation": "Zusatz-Weiterbildungen ergänzen ein Gebiet um weitere Kompetenzen und führen zu einer eigenen Bezeichnung. Sie sind weder Teil der Facharztprüfung noch eine Abrechnungsgenehmigung.",
    "id": 4
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wofür steht der Begriff Fachkunde in der Weiterbildungsordnung?",
    "options": {
      "A": "Für Kenntnisse und Fertigkeiten, die gesetzliche Vorschriften für bestimmte ärztliche Tätigkeiten verlangen.",
      "B": "Für ein Zeugnis der Weiterbildungsstätte über die Dauer und den Umfang der geleisteten Tätigkeit.",
      "C": "Für eine Bescheinigung über die Teilnahme an Kongressen im Rahmen der ärztlichen Fortbildungspflicht, die mit Punkten bewertet wird.",
      "D": "Für eine Bezeichnung, die zum Führen eines zweiten Facharzttitels im selben Gebiet berechtigt."
    },
    "answer": "A",
    "explanation": "Die Fachkunde weist Kompetenzen nach, die das Gesetz für bestimmte Tätigkeiten vorschreibt, etwa im Strahlenschutz. Sie ist weder ein Zeugnis über Weiterbildungszeiten noch ein Fortbildungsnachweis.",
    "id": 5
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was ist eine Kurs-Weiterbildung?",
    "options": {
      "A": "Ein Vorbereitungskurs der Ärztekammer, den Kandidaten vor dem Fachgespräch besuchen können.",
      "B": "Eine praktische Hospitation in einer fremden Klinik über mehrere Wochen ohne feste Lerninhalte, aber mit Bescheinigung.",
      "C": "Ein Fortbildungskongress, dessen Teilnahme mit Punkten der Fortbildungspflicht bewertet wird.",
      "D": "Eine strukturierte theoretische Unterweisung mit festgelegten Inhalten, die Teil der Weiterbildung ist."
    },
    "answer": "D",
    "explanation": "Kurs-Weiterbildungen vermitteln theoretische Inhalte in festgelegter Struktur und sind ein Baustein der Weiterbildung. Ein Kongress oder ein freiwilliger Prüfungskurs erfüllt diese Funktion nicht.",
    "id": 6
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was kennzeichnet ein Fallseminar?",
    "options": {
      "A": "Es ist eine Visite, bei der der Befugte die Behandlung ohne Beteiligung der Weiterzubildenden zeigt.",
      "B": "Praxisfälle werden dort strukturiert besprochen und gemeinsam reflektiert, um Kompetenzen zu festigen.",
      "C": "Es ist ein Gutachtertermin, in dem ein möglicher Behandlungsfehler gemeinsam geklärt wird.",
      "D": "Es ist eine Prüfungssimulation, die die Ärztekammer vor der Zulassung zur Prüfung verlangt, um die Eignung zu testen."
    },
    "answer": "B",
    "explanation": "Im Fallseminar werden Fälle aus der Praxis besprochen und reflektiert. Es ist ein Lernformat der Weiterbildung und kein Prüfungstermin oder Gutachterverfahren.",
    "id": 7
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wie wird der Begriff Kompetenz in der Weiterbildungsordnung verstanden?",
    "options": {
      "A": "Als Anzahl der durchgeführten Eingriffe, die der Katalog der Richtzahlen für das Gebiet nennt.",
      "B": "Als Summe der Weiterbildungsmonate, die in einem Gebiet bei verschiedenen Stätten gesammelt wurden.",
      "C": "Als Fähigkeit, Wissen, Erfahrung und Fertigkeiten in der ärztlichen Tätigkeit situationsgerecht und sicher anzuwenden.",
      "D": "Als formale Berechtigung einer Einrichtung, Ärzte in einem bestimmten Gebiet weiterbilden zu dürfen, die die Kammer vergibt."
    },
    "answer": "C",
    "explanation": "Kompetenz meint die Anwendung von Wissen und Fertigkeiten im Handeln, nicht bloße Zeit oder Zahlen. Die Weiterbildung soll also Können nachweisen und nicht nur Monate zählen.",
    "id": 8
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was regelt der Weiterbildungsplan?",
    "options": {
      "A": "Die Dienstplanung der Station einschließlich der Zuordnung von Bereitschaftsdiensten der Assistenten, den die Klinikleitung festlegt.",
      "B": "Den Ablauf des Fachgesprächs und die Reihenfolge, in der der Ausschuss die Themen aufruft.",
      "C": "Die sachliche und zeitliche Gliederung der Weiterbildung für den einzelnen Weiterzubildenden bei der Stätte.",
      "D": "Das Verzeichnis der befugten Ärztinnen und Ärzte, das die Ärztekammer im Land öffentlich führt und jährlich der Aufsicht meldet."
    },
    "answer": "C",
    "explanation": "Der Weiterbildungsplan gliedert Inhalte und Zeiten individuell und macht die Weiterbildung planbar. Dienstplan, Befugtenverzeichnis und Prüfungsablauf sind andere Dokumente.",
    "id": 9
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wofür sind Richtzahlen in der Weiterbildungsordnung gedacht?",
    "options": {
      "A": "Sie nennen die Zahl der Untersuchungen und Eingriffe, die zum Erwerb der Kompetenz erreicht werden sollen.",
      "B": "Sie legen fest, wie viele Prüfer in einem Prüfungsausschuss mindestens vertreten sein müssen.",
      "C": "Sie begrenzen die Zahl der Weiterbildungsstellen, die eine Abteilung gleichzeitig besetzen darf, je nach Größe der Klinik.",
      "D": "Sie bestimmen die Mindestzahl der Patienten, die eine Praxis pro Quartal behandeln muss."
    },
    "answer": "A",
    "explanation": "Richtzahlen sind Orientierungswerte für die praktische Erfahrung, die zum Kompetenzerwerb gehört. Sie sagen nichts über Stellenzahlen, Patientenzahlen oder Prüfer aus.",
    "id": 10
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was sind Gebiete der unmittelbaren Patientenversorgung?",
    "options": {
      "A": "Gebiete, die überwiegend an Universitätskliniken des Landes weitergebildet werden dürfen, nicht in Praxen oder Krankenhäusern.",
      "B": "Gebiete, in denen Weiterzubildende Patientinnen und Patienten selbst untersuchen und behandeln.",
      "C": "Gebiete, die Laborbefunde ohne persönlichen Patientenkontakt erstellen und beurteilen.",
      "D": "Gebiete, die als Schwerpunkte innerhalb der Chirurgie ihre eigene Bezeichnung führen."
    },
    "answer": "B",
    "explanation": "Entscheidend ist der direkte Kontakt mit Patienten in Diagnostik und Therapie. Laborgebiete ohne Patientenkontakt gehören nicht dazu, und die Weiterbildungsstätte spielt für die Definition keine Rolle.",
    "id": 11
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche berufsrechtliche Grundvoraussetzung gilt für den Beginn einer Weiterbildung?",
    "options": {
      "A": "Eine abgeschlossene Promotion im Fach des gewählten Gebietes muss nachgewiesen werden.",
      "B": "Die Approbation oder eine Erlaubnis zur Ausübung des ärztlichen Berufs muss vorliegen.",
      "C": "Eine mindestens einjährige Tätigkeit in einer eigenen Praxis muss vorher abgeleistet sein.",
      "D": "Eine Zulassung zur vertragsärztlichen Versorgung muss bei der Kassenärztlichen Vereinigung vorliegen."
    },
    "answer": "B",
    "explanation": "Weiterbildung setzt ärztliche Berufsausübung voraus und damit Approbation oder Berufserlaubnis. Promotion, eigene Praxis oder Kassenzulassung sind keine Bedingungen.",
    "id": 12
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Eine Ärztin absolviert einen Weiterbildungsabschnitt von zwei Monaten bei einer befugten Ärztin. Was gilt für die Anrechnung?",
    "options": {
      "A": "Der Abschnitt wird angerechnet, wenn die Ärztekammer ihn vorab einzeln genehmigt hat.",
      "B": "Der Abschnitt wird voll angerechnet, weil eine befugte Tätigkeit zählt, wenn sie schriftlich bestätigt und im Logbuch dokumentiert wird.",
      "C": "Der Abschnitt wird zur Hälfte angerechnet, also mit einem Monat auf die Mindestzeit.",
      "D": "Der Abschnitt ist zu kurz, denn Weiterbildungsabschnitte müssen in der Regel mindestens drei Monate umfassen."
    },
    "answer": "D",
    "explanation": "Die Weiterbildungsordnung verlangt für Abschnitte eine Mindestdauer von drei Monaten. Eine anteilige Anrechnung kürzerer Abschnitte sieht sie nicht vor.",
    "id": 13
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt in Weiterbildung war im Kalenderjahr insgesamt sieben Wochen wegen Krankheit abwesend. Was folgt für die Weiterbildungszeit?",
    "options": {
      "A": "Sieben Wochen werden abgezogen, da die Grenze von sechs Wochen überschritten wurde und Abweichungen voll zählen.",
      "B": "Es werden drei Wochen abgezogen, weil die Hälfte der Überschreitung angerechnet wird.",
      "C": "Eine Woche gilt als Unterbrechung und wird nicht angerechnet, weil sechs Wochen unschädlich sind.",
      "D": "Es wird nichts abgezogen, weil Krankheitszeiten rechtlich nicht als Unterbrechung gelten."
    },
    "answer": "C",
    "explanation": "Unterbrechungen wegen Krankheit bis zu sechs Wochen im Kalenderjahr bleiben ohne Folgen (§ 4 Abs. 4 WBO). Der überschießende Teil, hier eine Woche, wird nicht angerechnet und verlängert die Weiterbildung entsprechend.",
    "id": 14
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Eine Ärztin war in einem Kalenderjahr fünf Wochen im Urlaub und eine Woche krank. Wie wirkt sich das auf die Weiterbildungszeit aus?",
    "options": {
      "A": "Die Weiterbildungszeit bleibt unverändert, weil sechs Wochen im Kalenderjahr unschädlich sind.",
      "B": "Sechs Wochen werden abgezogen, weil Abwesenheit die Weiterbildung verlängert.",
      "C": "Zwei Wochen werden abgezogen, weil beide Gründe jeweils einzeln gewertet werden.",
      "D": "Eine Woche wird abgezogen, weil Krankheit und Urlaub getrennt betrachtet und dann jeweils gewertet werden müssen."
    },
    "answer": "A",
    "explanation": "Tariflicher Erholungsurlaub ist nach § 4 Abs. 4 WBO keine Unterbrechung. Die eine Woche Krankheit liegt weit unter der Grenze von sechs Wochen im Kalenderjahr, deshalb ändert sich die Weiterbildungszeit nicht.",
    "id": 15
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt hat im Kalenderjahr zehn Wochen wegen einer Erkrankung gefehlt. Wie viele Wochen werden nicht angerechnet?",
    "options": {
      "A": "Sechs Wochen, denn die Dauer der unschädlichen Grenze wird in diesem Fall abgezogen.",
      "B": "Keine Woche, denn Krankheit zählt auch bei langer Dauer als Weiterbildungszeit.",
      "C": "Zehn Wochen, denn bei einer Überschreitung wird die gesamte Abwesenheit abgezogen.",
      "D": "Vier Wochen, denn sechs Wochen im Kalenderjahr sind unschädlich und der Rest zählt nicht."
    },
    "answer": "D",
    "explanation": "Die Differenz zwischen zehn und sechs Wochen ergibt vier Wochen, die nicht angerechnet werden. Die ersten sechs Wochen bleiben unschädlich.",
    "id": 16
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Eine Weiterbildung in Teilzeit ist zulässig, wenn die Tätigkeit mindestens welchen Umfang hat?",
    "options": {
      "A": "Zwei Drittel der regelmäßigen ganztägigen Wochenarbeitszeit.",
      "B": "Drei Viertel der regelmäßigen ganztägigen Wochenarbeitszeit.",
      "C": "Die Hälfte der regelmäßigen ganztägigen Wochenarbeitszeit.",
      "D": "Ein Drittel der regelmäßigen ganztägigen Wochenarbeitszeit."
    },
    "answer": "C",
    "explanation": "Teilzeit wird anerkannt, wenn mindestens die Hälfte der Wochenarbeitszeit geleistet wird. Entsprechend verlängert sich die Gesamtdauer der Weiterbildung.",
    "id": 17
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Gebiet verlangt 36 Monate Mindestdauer. Der Arzt arbeitet durchgehend mit 50 Prozent der Wochenarbeitszeit. Wie lange dauert die Weiterbildung mindestens?",
    "options": {
      "A": "48 Monate, weil ein Drittel der Mindestdauer als Zuschlag hinzukommt.",
      "B": "36 Monate, weil die Mindestdauer bei Teilzeit gleich bleibt und der Umfang keine Rolle spielt.",
      "C": "54 Monate, weil die Hälfte der Differenz zur Vollzeit als Zuschlag auf die Mindestdauer kommt.",
      "D": "72 Monate, weil die Zeit bei halber Arbeitszeit auf das Doppelte verlängert wird."
    },
    "answer": "D",
    "explanation": "Bei halber Wochenarbeitszeit wird die Weiterbildung rechnerisch doppelt so lang: 36 mal 2 ergibt 72 Monate. Die Kompetenzen müssen trotzdem im geforderten Umfang erworben werden.",
    "id": 18
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt arbeitet in der Weiterbildung zu 60 Prozent der Wochenarbeitszeit. Die Mindestdauer des Abschnitts beträgt 24 Monate. Welche Dauer ergibt sich?",
    "options": {
      "A": "40 Monate, denn 24 Monate geteilt durch 0,6 ergeben diese Dauer.",
      "B": "36 Monate, denn 60 Prozent mehr als 24 Monate ergeben diese Dauer.",
      "C": "30 Monate, denn 24 Monate geteilt durch 0,8 ergeben diese Dauer.",
      "D": "34 Monate, denn 24 Monate plus 40 Prozent der Mindestdauer ergeben diese Dauer."
    },
    "answer": "A",
    "explanation": "Bei Teilzeit gilt: Mindestdauer geteilt durch den Beschäftigungsanteil. 24 geteilt durch 0,6 ergibt 40 Monate.",
    "id": 19
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt in Weiterbildung beantragt Teilzeit mit 40 Prozent der Wochenarbeitszeit. Was gilt?",
    "options": {
      "A": "Diese Tätigkeit unterschreitet die Hälfte der Wochenarbeitszeit und ist deshalb nicht als Weiterbildung anrechenbar.",
      "B": "Die Zeit wird angerechnet, wenn der Befugte die Teilzeit im Zeugnis ausdrücklich bestätigt.",
      "C": "Die Zeit wird angerechnet, wenn der Arzt die Differenz durch Bereitschaftsdienste ausgleicht und dies bestätigt wird.",
      "D": "Die Zeit wird mit dem Faktor 0,4 gewichtet angerechnet und verlängert die Weiterbildung, sodass der Arzt weiter in Teilzeit arbeiten kann."
    },
    "answer": "A",
    "explanation": "Teilzeit muss mindestens die Hälfte der Wochenarbeitszeit betragen. Darunter liegende Beschäftigungsumfänge zählen nicht, auch nicht mit Gewichtung.",
    "id": 20
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt arbeitet 75 Prozent der Wochenarbeitszeit. Die Mindestdauer beträgt 48 Monate. Welche Dauer ergibt sich?",
    "options": {
      "A": "56 Monate, weil das halbe Defizit zur Vollzeit ergänzt werden muss.",
      "B": "60 Monate, weil 25 Prozent der Mindestdauer ergänzt werden müssen.",
      "C": "64 Monate, weil 48 Monate geteilt durch 0,75 diese Dauer ergeben.",
      "D": "72 Monate, weil für den fehlenden Viertelanteil ein halbes Jahr je Weiterbildungsjahr aufgeschlagen wird."
    },
    "answer": "C",
    "explanation": "Die Rechnung lautet 48 geteilt durch 0,75 und ergibt 64 Monate. Ein pauschaler Aufschlag von 25 Prozent würde den Anteil der Arbeitszeit falsch berücksichtigen.",
    "id": 21
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Eine Ärztin führt seit zwei Jahren eine eigene Praxis. Kann sie diese Zeit als Weiterbildung anrechnen lassen?",
    "options": {
      "A": "Ja, zur Hälfte der Dauer, sofern die Praxis Mitglied der Kassenärztlichen Vereinigung ist.",
      "B": "Ja, wenn ein befugter Arzt die Praxis regelmäßig besucht und die Tätigkeit schriftlich bestätigt.",
      "C": "Ja, wenn die Ärztekammer die Praxis vorher als Weiterbildungsstätte zugelassen hat und die Zeit unter drei Jahren bleibt.",
      "D": "Nein, denn die Tätigkeit in eigener Praxis ist in der Regel nicht als Weiterbildung anrechenbar."
    },
    "answer": "D",
    "explanation": "Weiterbildung findet unter Anleitung befugter Ärzte statt. Eine selbstständige Tätigkeit in eigener Praxis erfüllt diese Anleitung in der Regel nicht und ist daher nicht anrechenbar.",
    "id": 22
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage zur Weiterbildung in einem zweiten Gebiet nach bereits erworbener Facharztkompetenz trifft zu?",
    "options": {
      "A": "Die Mindestdauer entfällt, wenn der Arzt bereits einen Facharzttitel im Gebiet der Chirurgie führt.",
      "B": "Die Mindestdauer bleibt unverändert, weil frühere Weiterbildungen nicht berücksichtigt werden dürfen.",
      "C": "Die Mindestdauer kann höchstens um die Hälfte verkürzt werden, wenn Inhalte bereits erworben wurden.",
      "D": "Die Mindestdauer wird nach Ermessen der Kammer auf bis zu ein Viertel der Zeit verkürzt."
    },
    "answer": "C",
    "explanation": "Bei einer zweiten Facharztweiterbildung können bereits erworbene Inhalte angerechnet werden, höchstens jedoch bis zur Halbierung der Mindestdauer. Ein vollständiger Wegfall ist nicht möglich.",
    "id": 23
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Gebiet verlangt 60 Monate Mindestdauer. Ein Facharzt eines verwandten Gebietes beginnt dort eine zweite Weiterbildung. Wie viele Monate kann die Kammer höchstens anrechnen?",
    "options": {
      "A": "24 Monate, weil zwei Fünftel der Mindestdauer anerkannt werden können.",
      "B": "45 Monate, weil bis zu drei Viertel der Mindestdauer angerechnet werden dürfen.",
      "C": "30 Monate, weil höchstens die Hälfte der Mindestdauer anrechenbar ist.",
      "D": "36 Monate, weil bis zu drei Fünftel der Mindestdauer angerechnet werden dürfen."
    },
    "answer": "C",
    "explanation": "Die Anrechnung ist auf die Hälfte der Mindestdauer begrenzt: 60 geteilt durch 2 ergibt 30 Monate. Mehr darf die Kammer bei einer zweiten Facharztweiterbildung nicht anrechnen.",
    "id": 24
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was geschieht, wenn bei Ablauf der Mindestdauer geforderte Weiterbildungsinhalte nicht erworben wurden?",
    "options": {
      "A": "Die Weiterbildungszeit verlängert sich, bis die fehlenden Inhalte nachgewiesen sind.",
      "B": "Die fehlenden Inhalte werden im Fachgespräch durch Fragen des Prüfungsausschusses ersetzt.",
      "C": "Die Kammer erteilt die Anerkennung und verweist auf die Fortbildungspflicht für die fehlenden Inhalte.",
      "D": "Die Weiterbildung gilt als gescheitert und muss in einem anderen Gebiet neu beginnen."
    },
    "answer": "A",
    "explanation": "Die Mindestdauer ist nur eine Untergrenze. Fehlende Inhalte müssen nachgeholt werden, und die Weiterbildungszeit verlängert sich entsprechend.",
    "id": 25
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wie ist die Weiterbildung zeitlich und beruflich angelegt?",
    "options": {
      "A": "Sie erfolgt in der Regel im Selbststudium mit einer schriftlichen Dokumentation der Fortschritte.",
      "B": "Sie erfolgt in der Regel ganztägig und hauptberuflich unter Anleitung befugter Ärzte.",
      "C": "Sie erfolgt in der Regel in Form von Wochenendkursen, die die Ärztekammer jährlich anbietet.",
      "D": "Sie erfolgt in der Regel nebenberuflich neben einer eigenen Niederlassung ohne Anleitung."
    },
    "answer": "B",
    "explanation": "Weiterbildung ist praktische ärztliche Tätigkeit unter Anleitung eines Befugten, ganztägig und hauptberuflich. Kurse und Selbststudium ergänzen sie nur.",
    "id": 26
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wer darf eine Facharztbezeichnung in Mecklenburg-Vorpommern führen?",
    "options": {
      "A": "Wer die Weiterbildungszeit abgeleistet hat, noch bevor die Ärztekammer die Anerkennung erteilt hat.",
      "B": "Wer die Anerkennung der Ärztekammer für die Bezeichnung besitzt, etwa nach bestandener Prüfung.",
      "C": "Wer von der Weiterbildungsstätte ein Zeugnis über die Dauer der Tätigkeit erhalten hat.",
      "D": "Wer die Facharztprüfung zugelassen bekam und das Fachgespräch bereits terminiert hat."
    },
    "answer": "B",
    "explanation": "Eine Bezeichnung darf geführt werden, wenn die Kammer sie anerkannt hat. Zeugnis, Zulassung oder abgeleistete Zeit allein reichen dafür nicht.",
    "id": 27
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt hat die Weiterbildungszeit abgeleistet und wirbt bereits mit der Bezeichnung des Gebietes, die Prüfung steht noch aus. Was gilt?",
    "options": {
      "A": "Er führt die Bezeichnung zulässig, wenn er den Zusatz in Weiterbildung hinzufügt und der Chef zustimmt.",
      "B": "Er führt die Bezeichnung zulässig, sobald der Zulassungsbescheid zur Prüfung zugestellt wurde.",
      "C": "Er führt die Bezeichnung zulässig, weil die Zeit abgeleistet und im Logbuch bestätigt ist.",
      "D": "Er führt die Bezeichnung unzulässig, weil die Anerkennung durch die Ärztekammer noch nicht vorliegt."
    },
    "answer": "D",
    "explanation": "Die Berechtigung entsteht erst mit der Anerkennung. Bis dahin ist das Führen der Bezeichnung irreführend und berufsrechtlich unzulässig.",
    "id": 28
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage zum Verhältnis von Facharzt, Schwerpunkt und Zusatz-Weiterbildung trifft zu?",
    "options": {
      "A": "Ein Zusatztitel ersetzt den Facharzt, sobald die Ärztekammer die Anerkennung ausgesprochen hat.",
      "B": "Ein Schwerpunkt setzt die Facharztanerkennung im zugehörigen Gebiet voraus, eine Zusatz-Weiterbildung teils ebenfalls.",
      "C": "Ein Facharzt setzt den Erwerb eines Schwerpunktes voraus, bevor die Prüfung abgelegt werden kann und der Titel geführt wird.",
      "D": "Ein Schwerpunkt kann ohne Facharzt erworben werden, eine Zusatz-Weiterbildung dagegen nicht."
    },
    "answer": "B",
    "explanation": "Der Schwerpunkt baut auf dem Facharzt des Gebietes auf, und bei vielen Zusatz-Weiterbildungen ist ein Facharzt vorgeschrieben. Umgekehrt braucht der Facharzt keinen Schwerpunkt.",
    "id": 29
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was ist mit dem Begriff Befugter im Zusammenhang mit der Weiterbildung gemeint?",
    "options": {
      "A": "Ein Mitglied der Prüfungskommission, das den Vorsitz bei einem Fachgespräch führen darf.",
      "B": "Eine Fachkraft der Verwaltung, die Weiterbildungszeiten für die Ärztekammer prüft und bestätigt, ohne ärztlich tätig zu sein.",
      "C": "Ein Chefarzt, der aufgrund seiner Stellung Weiterbildungen bescheinigen darf.",
      "D": "Eine Ärztin oder ein Arzt mit Befugnis der Ärztekammer, in einem Gebiet persönlich weiterzubilden."
    },
    "answer": "D",
    "explanation": "Befugte erhalten die Befugnis von der Ärztekammer für ein Gebiet und leiten die Weiterbildung persönlich an. Die Stellung als Chefarzt allein reicht dafür nicht.",
    "id": 30
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Warum bestimmt die Weiterbildungsordnung Mindestzeiten und zugleich Inhalte der Weiterbildung?",
    "options": {
      "A": "Weil die Mindestzeiten bei Teilzeit entfallen und dann der Inhaltskatalog zählt.",
      "B": "Weil Kompetenz weder durch Zeit allein noch durch Inhalte ohne ausreichende Erfahrung nachgewiesen werden kann.",
      "C": "Weil die Inhalte nach der Zulassung zur Prüfung von der Ärztekammer neu festgelegt werden.",
      "D": "Weil die Inhalte für die Prüfung gelten und die Zeiten allein über die Anerkennung entscheiden, die dann einheitlich gilt."
    },
    "answer": "B",
    "explanation": "Zeit und Inhalte ergänzen sich: Die Zeit sichert ausreichende Erfahrung, die Inhalte sichern den geforderten Kompetenzumfang. Beides wird für die Anerkennung benötigt.",
    "id": 31
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt arbeitet halbtags in einer Klinik und halbtags in eigener Praxis. Wie wird seine Klinikzeit für die Weiterbildung gewertet?",
    "options": {
      "A": "Die Klinikzeit zählt doppelt, weil der Arzt die Hälfte der Wochenarbeitszeit zusätzlich erbringt.",
      "B": "Die Klinikzeit zählt nicht, weil Weiterbildung eine Vollzeitstelle voraussetzt.",
      "C": "Die Klinikzeit zählt voll, weil die Tätigkeit in der Praxis die Weiterbildung beschleunigt.",
      "D": "Die Klinikzeit zählt anteilig als Teilzeit, die Praxistätigkeit wird nicht angerechnet."
    },
    "answer": "D",
    "explanation": "Die Hälfte der Wochenarbeitszeit erfüllt die Teilzeitgrenze, sodass die Klinikzeit anteilig gewertet wird. Die Zeit in eigener Praxis ist nicht anrechenbar.",
    "id": 32
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage über Weiterbildungsinhalte und das Logbuch ist richtig?",
    "options": {
      "A": "Der Kompetenzerwerb in den geforderten Inhalten wird im Logbuch laufend dokumentiert und bestätigt.",
      "B": "Das Logbuch ersetzt das Zeugnis der Weiterbildungsstätte und die Prüfung durch die Kammer.",
      "C": "Das Logbuch wird erst nach bestandener Prüfung angelegt und rückblickend ausgefüllt.",
      "D": "Das Logbuch dient dazu, die Dienstzeiten der Weiterzubildenden zu erfassen, und ersetzt die Inhaltsprüfung."
    },
    "answer": "A",
    "explanation": "Das Logbuch dokumentiert den Kompetenzerwerb fortlaufend und wird bestätigt. Es ersetzt weder das Zeugnis noch die Prüfung.",
    "id": 33
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Folge hat es, wenn eine Weiterbildung nach drei Jahren in Teilzeit mit 50 Prozent in Vollzeit wechselt?",
    "options": {
      "A": "Die Zeiten werden getrennt bewertet: Die Teilzeitphase zählt anteilig, die Vollzeitphase voll.",
      "B": "Die Zeiten werden rückwirkend wie Vollzeit gerechnet, weil der Arzt am Ende Vollzeit arbeitet.",
      "C": "Die Zeiten verfallen, weil ein Wechsel des Beschäftigungsumfangs nicht zulässig ist.",
      "D": "Die Zeiten werden anteilig mit 75 Prozent bewertet, weil der Durchschnitt gebildet wird."
    },
    "answer": "A",
    "explanation": "Jeder Abschnitt wird nach seinem tatsächlichen Beschäftigungsumfang gewertet. Eine rückwirkende Angleichung oder ein Durchschnitt ist nicht vorgesehen.",
    "id": 34
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Eine Ärztin wechselt innerhalb der Weiterbildung nach zehn Monaten die Weiterbildungsstätte. Was gilt für die bisherige Zeit?",
    "options": {
      "A": "Sie verfällt, weil Weiterbildungszeiten bei einer Stätte zusammenhängend zählen müssen.",
      "B": "Sie wird gewertet, wenn die neue Stätte mit der alten einen schriftlichen Vertrag geschlossen hat.",
      "C": "Sie bleibt anrechenbar, wenn der erste Abschnitt ordnungsgemäß bestätigt wurde.",
      "D": "Sie wird zur Hälfte gewertet, weil ein Wechsel eine Neubewertung auslöst."
    },
    "answer": "C",
    "explanation": "Ein Wechsel der Stätte ist üblich und lässt bereits bestätigte Zeiten bestehen. Voraussetzung ist die ordnungsgemäße Dokumentation durch Zeugnis und Logbuch.",
    "id": 35
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Bedeutung hat die Weiterbildungsordnung für die Ärztekammer Mecklenburg-Vorpommern rechtlich?",
    "options": {
      "A": "Sie ist eine unverbindliche Empfehlung der Bundesärztekammer an die Weiterbildungsstätten.",
      "B": "Sie ist eine Verwaltungsvorschrift des Gesundheitsministeriums für die Krankenhäuser.",
      "C": "Sie ist die Satzung der Kammer, die die Weiterbildung im Land verbindlich regelt.",
      "D": "Sie ist ein Bundesgesetz, das die Kammern unverändert übernehmen müssen."
    },
    "answer": "C",
    "explanation": "Die Kammer erlässt die Weiterbildungsordnung als Satzung auf Grundlage des Heilberufsgesetzes. Die Musterordnung der Bundesärztekammer dient nur als Vorlage und ist nicht bindend.",
    "id": 36
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Funktion hat die Mindestdauer der Weiterbildung?",
    "options": {
      "A": "Sie bildet einen Richtwert, der bei Nachweis der Inhalte unterschritten werden darf, sofern der Befugte zustimmt.",
      "B": "Sie bildet die untere Grenze, die zusätzlich zu den nachzuweisenden Inhalten erreicht werden muss.",
      "C": "Sie bildet die Frist, innerhalb der die Prüfung bei der Kammer beantragt werden muss.",
      "D": "Sie bildet die obere Grenze, nach der die Weiterbildung abgebrochen werden muss."
    },
    "answer": "B",
    "explanation": "Die Mindestdauer ist eine Untergrenze und ersetzt die Inhalte nicht. Eine Unterschreitung ist nicht möglich, und eine Frist für die Antragstellung ergibt sich daraus nicht.",
    "id": 37
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt hat in der Weiterbildung vier Monate unbezahlte Auszeit genommen. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Auszeit führt zum Verlust der Zulassung zur Weiterbildung bei dieser Stätte.",
      "B": "Die Auszeit bleibt ohne Folgen für die Weiterbildungszeit, weil sie unbezahlt und damit neutral ist.",
      "C": "Die Auszeit wird nicht angerechnet, weil sie nicht zu den Gründen zählt, für die bis zu sechs Wochen unschädlich sind.",
      "D": "Die Auszeit wird voll angerechnet, wenn die Kammer vorab informiert wurde."
    },
    "answer": "C",
    "explanation": "Unterbrechungen und Zeiten ohne Weiterbildung sind nicht anrechenbar. Unschädlich sind nur Unterbrechungen bis zu sechs Wochen im Kalenderjahr wegen Krankheit, Schwangerschaft, Elternzeit, Betreuungszeit sowie Wehr-, Ersatz- und Katastrophendienst. Eine freiwillige unbezahlte Auszeit gehört nicht dazu, sie verlängert die Weiterbildung um ihre gesamte Dauer.",
    "id": 38
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wie verhält sich die Weiterbildungsordnung zu Teilzeitbeschäftigung mit Blick auf die Qualität der Weiterbildung?",
    "options": {
      "A": "Teilzeit ist erlaubt, verlängert die Dauer aber nicht, weil die Inhalte verdichtet werden.",
      "B": "Teilzeit ist nicht erlaubt, weil Weiterbildung in Vollzeit erfolgen muss.",
      "C": "Teilzeit ist erlaubt, verlängert die Gesamtdauer entsprechend und verlangt dieselben Kompetenzen.",
      "D": "Teilzeit ist erlaubt und senkt die geforderten Inhalte proportional zum Beschäftigungsumfang."
    },
    "answer": "C",
    "explanation": "Teilzeit hält die Anforderungen an den Kompetenzerwerb gleich und verlängert dafür die Zeit. Eine Verminderung der Inhalte oder eine Verdichtung ohne Verlängerung ist nicht vorgesehen.",
    "id": 39
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was bedeutet der Begriff ambulante Weiterbildung im Zusammenhang mit der Weiterbildungsordnung?",
    "options": {
      "A": "Weiterbildungsabschnitte, die überwiegend in Rettungsmitteln außerhalb der Klinik stattfinden.",
      "B": "Weiterbildungsabschnitte, die bei einem Befugten in einer Praxis oder einem ambulanten Bereich abgeleistet werden.",
      "C": "Weiterbildungsabschnitte, die nach Abschluss der Facharztprüfung als Zusatz verlangt werden.",
      "D": "Weiterbildungsabschnitte, die per Fernunterricht und ohne Patientenkontakt absolviert werden."
    },
    "answer": "B",
    "explanation": "Ambulante Abschnitte finden in Praxen oder ambulanten Einrichtungen unter Anleitung eines Befugten statt. Der Begriff beschreibt den Ort, nicht die Prüfungsphase oder den Fernunterricht.",
    "id": 40
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage zur Weiterbildung in der Notfallaufnahme trifft im Rahmen der Begriffsbestimmungen der Weiterbildungsordnung zu?",
    "options": {
      "A": "Die Notfallaufnahme ist ein Schwerpunkt der Inneren Medizin, der gesondert geprüft wird.",
      "B": "Die Notfallaufnahme ist ein eigener Begriff, weil dort Patientenversorgung unter Zeitdruck für mehrere Gebiete erfolgt.",
      "C": "Die Notfallaufnahme zählt als ambulante Praxis und bedarf keiner Befugnis des Leiters, solange Fachärzte anwesend sind.",
      "D": "Die Notfallaufnahme ist keine Weiterbildungsstätte, weil Patienten dort kurz bleiben."
    },
    "answer": "B",
    "explanation": "Die Ordnung definiert die Notfallaufnahme als Bereich, in dem akute Patienten versorgt werden und Weiterbildung stattfinden kann. Sie ist kein Schwerpunkt und keine Praxis.",
    "id": 41
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage über das Ziel der Kompetenzorientierung in der Weiterbildung ist richtig?",
    "options": {
      "A": "Der Nachweis erfolgt über die Prüfung, sodass Logbuch und Zeugnis nachrangig sind.",
      "B": "Der Nachweis erfolgt über Zahlen, sodass erreichte Richtzahlen allein genügen.",
      "C": "Der Nachweis erfolgt über Fortbildungspunkte, die während der Weiterbildung gesammelt werden.",
      "D": "Der Nachweis erfolgt über erworbene Fähigkeiten, nicht allein über Dauer und Zahl der Fälle."
    },
    "answer": "D",
    "explanation": "Kompetenz wird über Können nachgewiesen. Richtzahlen sind Orientierung, und Dauer oder Fortbildungspunkte allein belegen keine Kompetenz.",
    "id": 42
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welcher Fall zeigt eine unschädliche Unterbrechung?",
    "options": {
      "A": "Ein Arzt fehlt wegen einer Grippe und einer Operation zusammen sieben Wochen im Kalenderjahr.",
      "B": "Ein Arzt fehlt wegen Urlaub und eines kurzen Infekts zusammen fünf Wochen im Kalenderjahr.",
      "C": "Ein Arzt fehlt wegen einer Operation und Reha insgesamt neun Wochen im Kalenderjahr.",
      "D": "Ein Arzt fehlt wegen eines Auslandsaufenthaltes sieben Wochen im Kalenderjahr."
    },
    "answer": "B",
    "explanation": "Tariflicher Urlaub ist keine Unterbrechung, und der Infekt bleibt mit unter sechs Wochen unschädlich. Bei sieben Wochen Krankheit oder mehr wird die Zeit über der Grenze von sechs Wochen nicht angerechnet, und ein Auslandsaufenthalt zählt ohnehin nicht zu den genannten Gründen.",
    "id": 43
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wer entscheidet über die Anerkennung von Weiterbildungszeiten bei einer anderen Kammer abgeleisteten Abschnitten?",
    "options": {
      "A": "Die Kassenärztliche Vereinigung entscheidet bei der Zulassung zur vertragsärztlichen Versorgung.",
      "B": "Die Bundesärztekammer entscheidet verbindlich für die Landeskammern.",
      "C": "Die Ärztekammer Mecklenburg-Vorpommern prüft die Nachweise im Anerkennungsverfahren selbst.",
      "D": "Die Weiterbildungsstätte entscheidet, bei der der Arzt zuletzt beschäftigt war."
    },
    "answer": "C",
    "explanation": "Die zuständige Landesärztekammer prüft die Nachweise im Anerkennungsverfahren. Bundesärztekammer und Kassenärztliche Vereinigung haben hierfür keine Entscheidungsbefugnis.",
    "id": 44
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt möchte nach der Facharztanerkennung in Mecklenburg-Vorpommern eine Zusatz-Weiterbildung beginnen. Was ist zuerst zu prüfen?",
    "options": {
      "A": "Ob die Ärztekammer die Zusatz-Weiterbildung nach einem Losverfahren zugeteilt hat.",
      "B": "Ob die Kassenärztliche Vereinigung der Zusatz-Weiterbildung vorab zugestimmt hat.",
      "C": "Ob die Zusatz-Weiterbildung einen Facharzt voraussetzt und welche Inhalte sie verlangt.",
      "D": "Ob der Arzt ein zweites Gebiet gewählt hat, in dem er die Zusatz-Weiterbildung erwirbt."
    },
    "answer": "C",
    "explanation": "Zusatz-Weiterbildungen haben eigene Voraussetzungen und Inhalte, die vor Beginn zu klären sind. Kassenärztliche Vereinigung und Losverfahren spielen keine Rolle.",
    "id": 45
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Schlussfolgerung ist richtig, wenn ein Arzt ohne bestätigtes Logbuch seine Weiterbildung belegen will?",
    "options": {
      "A": "Die Ärztekammer muss ihn zulassen, aber das Fachgespräch dauert dann länger.",
      "B": "Die Ärztekammer muss ihn zulassen, weil ein Zeugnis des Chefarztes das Logbuch ersetzt.",
      "C": "Die Ärztekammer prüft die Approbationsurkunde und zieht den Antrag danach zurück.",
      "D": "Die Ärztekammer kann die Zulassung zur Prüfung verweigern, weil Nachweise einschließlich Logbuch fehlen."
    },
    "answer": "D",
    "explanation": "Zeiten und Inhalte müssen durch Zeugnisse und Nachweise einschließlich Logbuch belegt sein. Fehlt das Logbuch, kann die Zulassung verweigert werden.",
    "id": 46
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Beschreibung passt zu einer Kompetenzbeschreibung in einem Gebiet?",
    "options": {
      "A": "Sie nennt Kenntnisse, Erfahrungen und Fertigkeiten, die zum Erwerb der Bezeichnung nachzuweisen sind.",
      "B": "Sie nennt die Gebühren, die für den Erwerb des Facharzttitels zu bezahlen sind.",
      "C": "Sie nennt die Namen der Weiterbildungsstätten, die ein Gebiet anbieten dürfen.",
      "D": "Sie nennt die Termine, an denen die Prüfungsausschüsse regelmäßig zusammenkommen."
    },
    "answer": "A",
    "explanation": "Die Kompetenzbeschreibung legt inhaltliche Anforderungen fest. Stätten, Gebühren und Termine stehen in anderen Regelungen.",
    "id": 47
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage über die Weiterbildung ist falsch?",
    "options": {
      "A": "Eine Weiterbildung verlängert sich, wenn geforderte Inhalte noch nicht erworben wurden.",
      "B": "Eine Weiterbildung kann in Teilzeit erfolgen, wenn mindestens die halbe Arbeitszeit geleistet wird.",
      "C": "Eine Weiterbildung in der eigenen Praxis ohne Befugten wird als Weiterbildungszeit angerechnet.",
      "D": "Eine Weiterbildung kann bei mehreren Befugten und mehreren Stätten abgeleistet werden."
    },
    "answer": "C",
    "explanation": "Die Tätigkeit in eigener Praxis ohne Anleitung eines Befugten ist nicht anrechenbar. Die anderen Aussagen entsprechen den Regeln der Weiterbildungsordnung.",
    "id": 48
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was beschreibt die Berufsbezeichnung nach bestandener Facharztprüfung rechtlich?",
    "options": {
      "A": "Sie weist die erworbene Kompetenz im Gebiet aus und darf im Berufsalltag geführt werden.",
      "B": "Sie begründet eine Zulassung zur vertragsärztlichen Versorgung am Wohnort.",
      "C": "Sie ersetzt die Approbation und gilt als eigenständige Berufserlaubnis des Arztes.",
      "D": "Sie berechtigt zur Leitung einer Weiterbildungsstätte mit den Befugnissen im Gebiet."
    },
    "answer": "A",
    "explanation": "Die Bezeichnung dokumentiert die Kompetenz im Gebiet. Kassenzulassung, Approbation und Befugnis sind davon unabhängige Rechtsakte.",
    "id": 49
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Bedeutung hat der Begriff Weiterbildungsstätte in der Weiterbildungsordnung?",
    "options": {
      "A": "Er bezeichnet die Praxis eines Niedergelassenen, die ohne weitere Zulassung weiterbilden darf.",
      "B": "Er bezeichnet die Kammergeschäftsstelle, bei der Anträge auf Zulassung gestellt werden.",
      "C": "Er bezeichnet das Gebäude der Universität, in dem die Fachgespräche geführt werden.",
      "D": "Er bezeichnet die von der Ärztekammer zugelassene Einrichtung, in der Weiterbildung stattfinden darf."
    },
    "answer": "D",
    "explanation": "Weiterbildungsstätten sind zugelassene Einrichtungen. Auch eine Praxis muss zugelassen sein, und die Kammergeschäftsstelle oder der Prüfungsort haben damit nichts zu tun.",
    "id": 50
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Kombination beschreibt die Pflichten des Weiterzubildenden sinnvoll?",
    "options": {
      "A": "Teilnahme an der Weiterbildung, laufende Dokumentation im Logbuch und Wahrnehmung der vorgeschriebenen Kurse.",
      "B": "Beantragung der Befugnis bei der Ärztekammer und Meldung der Weiterbildungsstätte.",
      "C": "Nachweis eigener Forschung, Veröffentlichung in Zeitschriften und Betreuung von Studierenden.",
      "D": "Teilnahme an den Sitzungen der Prüfungskommission und Mitwirkung bei Zulassungsentscheidungen."
    },
    "answer": "A",
    "explanation": "Weiterzubildende erwerben die Kompetenzen, dokumentieren sie und nehmen verlangte Kurse wahr. Befugnis und Zulassung der Stätte liegen auf Seiten der Befugten und der Einrichtung.",
    "id": 51
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Eine Ärztin beginnt die Weiterbildung am 1. April. Bis zum 31. Dezember desselben Jahres war sie insgesamt vier Wochen krank. Was ist für dieses Kalenderjahr richtig?",
    "options": {
      "A": "Die vier Wochen werden zur Hälfte abgezogen, weil sie im ersten Jahr anfielen.",
      "B": "Die vier Wochen liegen unter der Grenze von sechs Wochen und bleiben ohne Folgen.",
      "C": "Die vier Wochen verlängern die Weiterbildung um sechs Wochen als Ausgleich.",
      "D": "Die vier Wochen werden abgezogen, weil das Jahr nicht ganz weitergebildet wurde."
    },
    "answer": "B",
    "explanation": "Die Grenze von sechs Wochen gilt je Kalenderjahr. Vier Wochen unterschreiten sie, daher entsteht kein Abzug.",
    "id": 52
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage zur Rolle des Weiterbildungsplans bei der Kontrolle der Weiterbildung stimmt?",
    "options": {
      "A": "Er ermöglicht dem Befugten und Weiterzubildenden, Fortschritt und fehlende Inhalte rechtzeitig zu erkennen.",
      "B": "Er dient der Dienstplanung und hat mit Kompetenzen nichts zu tun.",
      "C": "Er wird von der Ärztekammer für Weiterzubildende zentral festgelegt.",
      "D": "Er ersetzt das Logbuch und muss der Ärztekammer bei Antrag auf Zulassung zur Prüfung nicht vorgelegt werden."
    },
    "answer": "A",
    "explanation": "Ein Weiterbildungsplan strukturiert Inhalte und Zeiten und macht Lücken sichtbar. Er ersetzt das Logbuch nicht und wird nicht zentral von der Kammer vorgegeben.",
    "id": 53
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Ein Arzt schließt die Mindestdauer ab, doch die Richtzahl für ein Verfahren ist nicht erreicht. Was folgt aus der Weiterbildungsordnung am ehesten?",
    "options": {
      "A": "Die Richtzahl wird für den Arzt halbiert, wenn er die Zeit erfüllt hat.",
      "B": "Die Prüfung entfällt, und die Kammer erkennt die Bezeichnung nach der Mindestdauer ohne Fachgespräch an.",
      "C": "Die Weiterbildung ist beendet, weil Richtzahlen unverbindlich sind.",
      "D": "Es muss geprüft werden, ob die Kompetenz trotzdem nachgewiesen ist, sonst verlängert sich die Weiterbildung."
    },
    "answer": "D",
    "explanation": "Richtzahlen geben Orientierung für den Kompetenzerwerb. Fehlt die Kompetenz, verlängert sich die Weiterbildung, ein automatisches Halbieren gibt es nicht.",
    "id": 54
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Rolle spielt die Dauer eines Kurses bei der Weiterbildung?",
    "options": {
      "A": "Kurse ersetzen bei Teilnahme die Hälfte der praktischen Weiterbildungszeit.",
      "B": "Kurse sind Pflichtbestandteile mit festgelegten Inhalten und ersetzen die praktische Tätigkeit nicht.",
      "C": "Kurse dürfen erst in der Zeit nach bestandener Prüfung belegt werden.",
      "D": "Kurse sind freiwillig und werden vom Prüfungsausschuss bei der Zulassung zur Prüfung nicht berücksichtigt."
    },
    "answer": "B",
    "explanation": "Kurs-Weiterbildungen sind vorgeschriebene Bausteine und ergänzen die praktische Tätigkeit. Sie ersetzen keine Weiterbildungszeit.",
    "id": 55
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Was folgt, wenn die Ärztekammer einen nicht angerechneten Abschnitt von zwei Monaten feststellt?",
    "options": {
      "A": "Der Abschnitt zählt zur Hälfte, und ein Monat muss nachgeholt werden.",
      "B": "Der Abschnitt zählt nicht, und die fehlende Zeit muss nachgeholt werden.",
      "C": "Der Abschnitt wird nachträglich genehmigt, wenn der Befugte zustimmt.",
      "D": "Der Abschnitt zählt bei Zusatz-Weiterbildungen mit."
    },
    "answer": "B",
    "explanation": "Zu kurze Abschnitte werden nicht angerechnet. Eine anteilige Wertung oder nachträgliche Genehmigung ist in der Regel nicht möglich.",
    "id": 56
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage zum Verhältnis von Weiterbildung und Berufsausübung ist richtig?",
    "options": {
      "A": "Weiterbildung ist eine Fortbildungsmaßnahme, die mit Punkten der Kammer bewertet wird.",
      "B": "Weiterbildung ist ein Studium, das neben der Berufsausübung an der Universität stattfindet.",
      "C": "Weiterbildung ist ärztliche Berufsausübung unter Anleitung und kein Studium neben dem Beruf.",
      "D": "Weiterbildung ist eine Prüfungsvorbereitung, die der Arzt in der Freizeit absolviert."
    },
    "answer": "C",
    "explanation": "Die Kompetenzen werden in der Praxis der ärztlichen Tätigkeit erworben. Fortbildung mit Punkten und Studium sind davon klar zu trennen.",
    "id": 57
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Folge hat die Verlängerung einer Weiterbildung wegen fehlender Inhalte für die Prüfungszulassung?",
    "options": {
      "A": "Die Zulassung entfällt, und der Arzt muss das Gebiet wechseln.",
      "B": "Die Zulassung erfolgt zügig, und die Inhalte werden im Fachgespräch ergänzt.",
      "C": "Die Zulassung erfolgt nach Ablauf eines Jahres, auch bei offenem Stand der Inhalte.",
      "D": "Die Zulassung erfolgt erst, wenn die erforderlichen Zeiten und Inhalte nachgewiesen sind."
    },
    "answer": "D",
    "explanation": "Voraussetzung für die Zulassung sind belegte Zeiten und Inhalte. Das Fachgespräch ersetzt fehlende Weiterbildung nicht.",
    "id": 58
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Wer darf bestätigen, dass eine bestimmte Kompetenz im Logbuch erreicht wurde?",
    "options": {
      "A": "Der Verwaltungsleiter der Klinik mit Unterschrift auf dem Dienstplan.",
      "B": "Der Prüfungsvorsitzende der Ärztekammer während des Fachgesprächs.",
      "C": "Ein Oberarzt der Klinik, auch ohne Befugnis.",
      "D": "Der zuständige Befugte, der die Weiterbildung persönlich anleitet."
    },
    "answer": "D",
    "explanation": "Die Bestätigung gehört zur persönlichen Anleitung durch den Befugten. Oberärzte ohne Befugnis oder Verwaltungsleiter sind dafür nicht zuständig.",
    "id": 59
  },
  {
    "domain": "wbo_struktur_ziele",
    "question": "Welche Aussage zur Verknüpfung der Weiterbildung mit dem Heilberufsgesetz stimmt?",
    "options": {
      "A": "Das Heilberufsgesetz ermächtigt die Kammer, die Weiterbildung durch Satzung zu regeln.",
      "B": "Das Heilberufsgesetz verbietet die Weiterbildung in Teilzeit und verlangt Vollzeitstellen.",
      "C": "Das Heilberufsgesetz regelt die Details der Weiterbildung, die Kammer hat keinen Gestaltungsspielraum.",
      "D": "Das Heilberufsgesetz gilt für Zahnärzte und nicht für die Weiterbildung von Ärzten."
    },
    "answer": "A",
    "explanation": "Die Kammer als Körperschaft des öffentlichen Rechts erlässt die Weiterbildungsordnung als Satzung auf gesetzlicher Grundlage. Die Details bleiben ihr überlassen.",
    "id": 60
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine Fachärztin für Chirurgie besitzt Befugnisse im Gebiet Chirurgie an einer Klinik und führt nebenberuflich an einer zweiten Stätte Weiterbildung durch. Wie viele Befugnisse im Gebiet darf sie nach der WBO M-V höchstens innehaben?",
    "options": {
      "A": "Eine Befugnis im Gebiet, weitere werden über den Verbund erteilt",
      "B": "Drei Befugnisse im Gebiet, wenn eine als Erstbefugnis befristet ist",
      "C": "Zwei Befugnisse im Gebiet, die auf die Zusatz-Weiterbildungen angerechnet werden",
      "D": "Zwei Befugnisse im Gebiet, zusätzlich zwei für Zusatz-Weiterbildungen"
    },
    "answer": "D",
    "explanation": "Die WBO begrenzt die Befugnisse im Gebiet auf zwei und erlaubt zusätzlich zwei für Zusatz-Weiterbildungen. Die Zusatz-Befugnisse werden nicht auf die Gebietsbefugnisse angerechnet, und eine befristete Erstbefugnis zählt ebenfalls mit.",
    "id": 61
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Oberarzt hält bereits zwei Befugnisse im Gebiet Innere Medizin. Er beantragt zusätzlich eine Befugnis für eine Zusatz-Weiterbildung. Wie ist die Rechtslage?",
    "options": {
      "A": "Abgelehnt, weil insgesamt höchstens zwei Befugnisse je Arzt zulässig sind",
      "B": "Abgelehnt, weil Zusatz-Befugnisse Fachärzten eines anderen Gebiets vorbehalten sind",
      "C": "Möglich, aber erst nach Rückgabe einer der beiden Gebietsbefugnisse",
      "D": "Möglich, denn für Zusatz-Weiterbildungen sind zwei weitere Befugnisse erlaubt"
    },
    "answer": "D",
    "explanation": "Die Begrenzung auf zwei Befugnisse gilt für das Gebiet, die Zusatz-Weiterbildungen haben eine eigene Obergrenze von zwei. Eine Rückgabe einer Gebietsbefugnis ist deshalb nicht Voraussetzung.",
    "id": 62
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Dr. Weber erhält erstmals eine Weiterbildungsbefugnis. Für welchen Zeitraum wird eine solche Erstbefugnis nach der WBO M-V grundsätzlich erteilt?",
    "options": {
      "A": "Für drei Jahre, danach wird über die Verlängerung entschieden",
      "B": "Für ein Jahr, danach wird neu entschieden",
      "C": "Für sechs Monate als Probezeit, anschließend mit voller Dauer",
      "D": "Für fünf Jahre, entsprechend dem Überprüfungsrhythmus der Stätte"
    },
    "answer": "B",
    "explanation": "Erstbefugnisse sind grundsätzlich auf ein Jahr befristet. Der Fünf-Jahres-Rhythmus betrifft die Überprüfung der Weiterbildungsstätte, nicht die Befugnis einer Person.",
    "id": 63
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein befugter Chefarzt lässt die tägliche Weiterbildung und alle Beurteilungen von einem Oberarzt ohne eigene Befugnis durchführen und unterschreibt nur die Zeugnisse. Ist das zulässig?",
    "options": {
      "A": "Ja, wenn der Oberarzt die Facharztanerkennung des Gebiets besitzt",
      "B": "Nein, der Befugte muss die Weiterbildung persönlich leiten, Mitarbeit anderer Ärzte ist aber möglich",
      "C": "Ja, sofern das jährliche Gespräch vom Chefarzt selbst geführt wird und der Oberarzt die Beurteilungen unterschreibt",
      "D": "Ja, wenn die Ärztekammer über die Aufgabenteilung informiert wurde"
    },
    "answer": "B",
    "explanation": "Die Befugnis verpflichtet zur persönlichen Leitung der Weiterbildung. Andere Ärzte dürfen beteiligt werden, die Verantwortung bleibt aber beim Befugten, auch wenn die Kammer informiert ist.",
    "id": 64
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Frau Dr. Lenz ist befugte Ärztin. Welche Pflicht hat sie im Verlauf der Weiterbildung gegenüber ihrem Weiterzubildenden?",
    "options": {
      "A": "Nach Erreichen einer Richtzahl eine schriftliche Beurteilung an die Kammer senden",
      "B": "Halbjährlich eine mündliche Zwischenprüfung abnehmen und protokollieren",
      "C": "Mindestens jährlich ein Gespräch zum Weiterbildungsstand führen und festhalten",
      "D": "Das Gespräch auf Wunsch des Weiterzubildenden führen und festhalten"
    },
    "answer": "C",
    "explanation": "Die WBO verlangt ein regelmäßiges, mindestens jährliches Gespräch zum Stand der Weiterbildung. Zwischenprüfungen oder Berichte pro Richtzahl sieht sie nicht vor, und das Gespräch hängt nicht vom Wunsch des Weiterzubildenden ab.",
    "id": 65
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Zwei Fachärztinnen arbeiten in Teilzeit mit je der Hälfte der Wochenarbeitszeit auf derselben Station und wollen gemeinsam einen Assistenzarzt weiterbilden. Welche Aussage trifft zu?",
    "options": {
      "A": "Eine der beiden Ärztinnen muss auf Vollzeit aufstocken, um überhaupt befugt werden zu können",
      "B": "Beide erhalten je eine anteilige Befugnis entsprechend ihrem jeweiligen Zeitanteil an der Stelle",
      "C": "Gemeinsame Befugnis ist möglich, wenn die Weiterbildung gemeinsam gesichert ist",
      "D": "Eine gemeinsame Befugnis ist für Zusatz-Weiterbildungen vorgesehen, aber nicht für das Gebiet"
    },
    "answer": "C",
    "explanation": "Für Teilzeittätigkeit kennt die WBO die gemeinsame Befugnis mehrerer Ärzte. Eine Pflicht zur Vollzeit besteht nicht, und eine anteilige Befugnis nach Zeitanteilen gibt es nicht.",
    "id": 66
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Assistenzarzt möchte vor seinem Wechsel prüfen, wer an seiner Wunschklinik befugt ist. Wo findet er diese Information?",
    "options": {
      "A": "Im Verzeichnis der Befugten und Stätten bei der Ärztekammer",
      "B": "Im Mitgliederverzeichnis der Kassenärztlichen Vereinigung des Landes",
      "C": "Im Krankenhausplan des Landes, der die Befugten namentlich nennt",
      "D": "Im Arztregister der Aufsichtsbehörde beim zuständigen Ministerium"
    },
    "answer": "A",
    "explanation": "Die Ärztekammer führt ein Verzeichnis der Befugten und Weiterbildungsstätten, damit Weiterzubildende gezielt wählen können. Krankenhausplan und KV-Verzeichnisse haben einen anderen Zweck.",
    "id": 67
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Weshalb sieht die WBO M-V eine Evaluation der Weiterbildung vor?",
    "options": {
      "A": "Die Ärztekammer prüft damit, ob Weiterzubildende die Richtzahlen erreicht haben und rechtzeitig zur Prüfung zugelassen werden",
      "B": "Damit wird die Anzahl der Weiterbildungsstellen im Land festgelegt",
      "C": "Weiterbildungsbefugte und Stätten werden durch die Weiterzubildenden bewertet, um die Qualität zu sichern",
      "D": "Sie dient dem Nachweis der Prüfungsreife vor der Zulassung zur Facharztprüfung"
    },
    "answer": "C",
    "explanation": "Die Evaluation ist ein Instrument der Qualitätssicherung und gibt Rückmeldungen der Weiterzubildenden zur Weiterbildung. Mit dem Leistungsnachweis oder der Stellenplanung hat sie nichts zu tun.",
    "id": 68
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Mitteilung gehört zu den Pflichten eines Befugten, wenn ein neuer Arzt bei ihm beginnt?",
    "options": {
      "A": "Er meldet der Ärztekammer den Beginn der Weiterbildung dieses Arztes",
      "B": "Er sendet der Kammer ein erstes Zeugnis über die ersten sechs Monate",
      "C": "Er beantragt bei der Kammer die Zulassung des Arztes zur Facharztprüfung",
      "D": "Er teilt der Kassenärztlichen Vereinigung den Beginn der Weiterbildung mit"
    },
    "answer": "A",
    "explanation": "Zu Beginn der Weiterbildung ist der Kammer die Aufnahme zu melden. Zeugnis und Prüfungszulassung folgen erst später, und die KV ist für diese Meldung nicht zuständig.",
    "id": 69
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Was muss eine Ärztin ihrem Antrag auf Erteilung einer Weiterbildungsbefugnis beifügen?",
    "options": {
      "A": "Eine Liste aller bisher Weitergebildeten mit Prüfungsergebnissen",
      "B": "Einen Nachweis über Lehraufträge an einer Universität des Landes",
      "C": "Eine Bescheinigung der Kassenärztlichen Vereinigung über die Abrechnungsgenehmigung",
      "D": "Ein Weiterbildungsprogramm, das den zeitlichen und inhaltlichen Ablauf der Weiterbildung darlegt"
    },
    "answer": "D",
    "explanation": "Die Kammer entscheidet anhand eines Weiterbildungsprogramms, ob die Inhalte vermittelt werden können. Lehraufträge oder Abrechnungsgenehmigungen sind keine Antragsunterlagen.",
    "id": 70
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "In welchen Abständen wird die Zulassung einer Weiterbildungsstätte nach der WBO M-V überprüft?",
    "options": {
      "A": "Jährlich im Zusammenhang mit der Evaluation",
      "B": "In Abständen von fünf Jahren",
      "C": "In Abständen von drei Jahren",
      "D": "In Abständen von zehn Jahren zusammen mit der Krankenhausplanung"
    },
    "answer": "B",
    "explanation": "Die Zulassung einer Weiterbildungsstätte wird in fünfjährigen Abständen überprüft. Jährlich verlangt die WBO dagegen das Gespräch mit dem Weiterzubildenden.",
    "id": 71
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Die Zulassung einer Klinik als Weiterbildungsstätte steht unter Widerrufsvorbehalt. Was folgt daraus?",
    "options": {
      "A": "Die Klinik muss die Zulassung nach der Überprüfung neu beantragen",
      "B": "Weiterzubildende dürfen ihre Zeiten dort vorläufig anrechnen lassen",
      "C": "Die Kammer kann sie bei Wegfall der Voraussetzungen widerrufen",
      "D": "Die Zulassung endet nach Ablauf von fünf Jahren von selbst"
    },
    "answer": "C",
    "explanation": "Ein Widerrufsvorbehalt erlaubt der Kammer, die Zulassung zu beenden, wenn die Voraussetzungen später entfallen. Bereits zurückgelegte Zeiten bleiben davon unberührt, und die Zulassung läuft nicht von selbst aus.",
    "id": 72
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Voraussetzung muss eine Einrichtung erfüllen, um als Weiterbildungsstätte zugelassen zu werden?",
    "options": {
      "A": "Sie muss mindestens dreihundert Betten oder zwei Fachabteilungen haben",
      "B": "Sie muss durch ein anerkanntes Qualitätssiegel zertifiziert sein",
      "C": "Sie muss Mitglied einer wissenschaftlichen Fachgesellschaft sein",
      "D": "Patienten und Ausstattung müssen die Inhalte ermöglichen"
    },
    "answer": "D",
    "explanation": "Entscheidend ist, dass Patientenspektrum, Ausstattung und befugte Ärzte die vorgeschriebenen Inhalte abdecken. Bettenzahl, Zertifikat oder Fachgesellschaft sind keine Zulassungsvoraussetzungen.",
    "id": 73
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Assistenzarzt rotiert im Weiterbildungsverbund zwischen einer Klinik und einer Praxis. Mit wem schließt er den Arbeitsvertrag?",
    "options": {
      "A": "Mit einer der beteiligten Stätten, nicht mit jeder einzelnen",
      "B": "Mit den beteiligten Stätten jeweils ein eigenes Arbeitsverhältnis für den Abschnitt",
      "C": "Mit der Ärztekammer als Träger des Verbunds",
      "D": "Mit dem Befugten, der die Verbundbefugnis innehat, persönlich"
    },
    "answer": "A",
    "explanation": "Im Verbund genügt der Arbeitsvertrag mit einer Stätte, die Rotation verläuft im Rahmen dieses Vertrags. Die Kammer ist weder Arbeitgeberin noch Vertragspartnerin.",
    "id": 74
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Der Assistenzarzt aus dem Verbund war sechs Monate in der kooperierenden Praxis tätig. Wer stellt das Zeugnis über diesen Abschnitt aus?",
    "options": {
      "A": "Der Befugte der Stätte, mit der der Arbeitsvertrag besteht, für den gesamten Verbund",
      "B": "Die Ärztekammer nach Abschluss der Rotation",
      "C": "Der Koordinator des Verbunds als Vertreter aller Befugten",
      "D": "Der Befugte der Stätte, an der dieser Abschnitt abgeleistet wurde"
    },
    "answer": "D",
    "explanation": "Das Zeugnis stellt jeweils die Stätte aus, an der die Zeit verbracht wurde, weil nur sie die Leistung beurteilen kann. Der Vertragsarbeitgeber ist dafür nicht zuständig.",
    "id": 75
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Dr. Hahn hat vor acht Monaten die Anerkennung als Facharzt erhalten und beantragt eine Weiterbildungsbefugnis. Wie wird der Antrag voraussichtlich beschieden?",
    "options": {
      "A": "Abgelehnt, weil eine mehrjährige Tätigkeit nach der Facharztanerkennung fehlt",
      "B": "Erteilt, weil die Facharztanerkennung zur Befugnis genügt",
      "C": "Erteilt als Erstbefugnis für sechs Monate",
      "D": "Zurückgestellt, bis das Weiterbildungsprogramm von der Fachgesellschaft geprüft ist"
    },
    "answer": "A",
    "explanation": "Befugte müssen nach Abschluss ihrer eigenen Weiterbildung mehrere Jahre im Gebiet tätig gewesen sein. Allein die Anerkennung reicht nicht, eine Prüfung durch die Fachgesellschaft ist nicht vorgesehen.",
    "id": 76
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Wie unterscheiden sich Rücknahme und Widerruf einer Befugnis?",
    "options": {
      "A": "Bei der Rücknahme fehlten die Voraussetzungen von Anfang an, beim Widerruf entfallen sie nachträglich",
      "B": "Die Rücknahme betrifft die Weiterbildungsstätte, der Widerruf dagegen die Person des einzelnen Befugten",
      "C": "Die Rücknahme ist befristet, der Widerruf endet erst mit dem Ruhestand",
      "D": "Bei der Rücknahme gilt die Anhörung, beim Widerruf wird sie nicht verlangt"
    },
    "answer": "A",
    "explanation": "Rücknahme setzt eine von Beginn an rechtswidrige Erteilung voraus, Widerruf einen späteren Wegfall der Voraussetzungen. Beide gelten für Befugnis und Zulassung, und vorher ist grundsätzlich anzuhören.",
    "id": 77
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine Befugnis wurde aufgrund eines gefälschten Nachweises über die Tätigkeit nach der Facharztanerkennung erteilt. Wie reagiert die Kammer rechtlich richtig?",
    "options": {
      "A": "Sie nimmt die Befugnis zurück, weil die Voraussetzungen von Anfang an fehlten",
      "B": "Sie widerruft die Befugnis, weil die Voraussetzungen nachträglich entfallen sind",
      "C": "Sie wartet die Überprüfung der Stätte in fünf Jahren ab",
      "D": "Sie verkürzt die Befugnis auf ein Jahr und prüft erneut"
    },
    "answer": "A",
    "explanation": "Bei einer von Anfang an unrichtigen Grundlage ist die Rücknahme das passende Mittel. Ein Widerruf kommt bei späterem Wegfall in Betracht.",
    "id": 78
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine befugte Ärztin wird durch eine längere Erkrankung dauerhaft unfähig, die Weiterbildung zu leiten. Welches Mittel ist grundsätzlich einschlägig?",
    "options": {
      "A": "Die Rücknahme der Befugnis mit Wirkung auf den Erteilungszeitpunkt",
      "B": "Die Aberkennung der Facharztbezeichnung durch die Kammer",
      "C": "Die Umwandlung der Befugnis in eine gemeinsame Befugnis",
      "D": "Der Widerruf wegen späteren Wegfalls der Voraussetzungen"
    },
    "answer": "D",
    "explanation": "Die Voraussetzungen lagen bei Erteilung vor und entfallen nun, also ist der Widerruf passend. Die Facharztbezeichnung wird dadurch nicht berührt.",
    "id": 79
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Aussage zur Weiterbildungsbefugnis ist FALSCH?",
    "options": {
      "A": "Sie wird für ein bestimmtes Gebiet, einen Schwerpunkt oder eine Zusatz-Weiterbildung erteilt",
      "B": "Sie setzt eine mehrjährige Tätigkeit nach der eigenen Facharztanerkennung voraus",
      "C": "Die Befugnis erlaubt es, die Weiterbildung vollständig an Oberärzte zu übertragen",
      "D": "Sie kann als gemeinsame Befugnis bei Teilzeittätigkeit erteilt werden"
    },
    "answer": "C",
    "explanation": "Die Befugnis verpflichtet zur persönlichen Leitung, eine vollständige Übertragung ist also nicht erlaubt. Die übrigen Aussagen geben die WBO zutreffend wieder.",
    "id": 80
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Aussage zum Weiterbildungsverbund ist FALSCH?",
    "options": {
      "A": "Der Arbeitsvertrag besteht mit einer der beteiligten Stätten",
      "B": "Das Zeugnis stellt die Stätte aus, an der der Abschnitt abgeleistet wurde",
      "C": "Der Weiterzubildende muss mit jeder beteiligten Stätte einen eigenen Arbeitsvertrag abschließen",
      "D": "Der Verbund soll Inhalte abdecken, die eine einzelne Stätte nicht vermitteln kann"
    },
    "answer": "C",
    "explanation": "Im Verbund reicht ein Arbeitsvertrag mit einer Stätte aus, mehrere Verträge sind nicht erforderlich. Die anderen Aussagen entsprechen der Verbundregelung.",
    "id": 81
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine Assistenzärztin in Vollzeit absolviert im Rahmen ihrer Weiterbildung einen Einsatz von zwei Monaten in einem externen Fach. Wie ist die Einsatzdauer rechtlich einzuordnen?",
    "options": {
      "A": "Abschnitte sind ab vier Wochen anrechenbar, wenn ein Zeugnis vorliegt",
      "B": "Zwei Monate genügen, wenn der Befugte die erworbene Kompetenz bestätigt",
      "C": "Mindestens drei Monate, zwei Monate sind für sich nicht anrechenbar",
      "D": "Abschnitte müssen mindestens sechs Monate dauern, um angerechnet zu werden"
    },
    "answer": "C",
    "explanation": "Weiterbildungsabschnitte müssen grundsätzlich mindestens drei Monate umfassen, damit sie angerechnet werden. Die Bestätigung durch den Befugten ersetzt diese Mindestdauer nicht.",
    "id": 82
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Weiterzubildender will sechs Monate in einer eigenen Praxis tätig sein und beantragt deren Anrechnung. Wie wird entschieden?",
    "options": {
      "A": "Nicht anrechenbar, eigene Praxis ist keine Weiterbildung",
      "B": "Anrechenbar, wenn ein befugter Arzt die Praxis regelmäßig zur Supervision besucht",
      "C": "Anrechenbar mit der Hälfte der Zeit als Teilzeitweiterbildung",
      "D": "Anrechenbar, wenn die Praxis als Stätte zugelassen ist"
    },
    "answer": "A",
    "explanation": "Weiterbildung erfolgt unter Anleitung eines Befugten in einer zugelassenen Stätte, eigene Praxistätigkeit ist deshalb grundsätzlich nicht anrechenbar. Stundenweise Besuche ändern daran nichts.",
    "id": 83
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Arzt arbeitet im Krankenhaus mit vierzig Prozent der regulären Wochenarbeitszeit und möchte dies als Weiterbildung anerkennen lassen. Wie ist die Lage?",
    "options": {
      "A": "Teilzeit zählt ab der Hälfte der Wochenarbeitszeit",
      "B": "Teilzeit ist ab einem Drittel der Wochenarbeitszeit anrechenbar",
      "C": "Teilzeit wird bei Betreuung von Kindern anerkannt",
      "D": "Teilzeit zählt in beliebigem Umfang, die Weiterbildung dauert dann länger"
    },
    "answer": "A",
    "explanation": "Teilzeitweiterbildung setzt mindestens die Hälfte der regulären Wochenarbeitszeit voraus. Ein Grund für die Teilzeit wird nicht verlangt, und unterhalb der Hälfte gibt es keine Anrechnung.",
    "id": 84
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Angaben gehören in ein Zeugnis nach der WBO, wenn die Weiterbildung in Teilzeit erfolgte oder unterbrochen wurde?",
    "options": {
      "A": "Es nennt die Zeiten ohne Teilzeit und Unterbrechungen, weil die Kammer diese selbst erfasst",
      "B": "Das Zeugnis nennt auch Teilzeit und Unterbrechungen, damit die Kammer die anrechenbare Zeit berechnen kann",
      "C": "Es nennt Teilzeit, nicht aber Unterbrechungen, weil diese im Logbuch stehen",
      "D": "Es nennt die Gesamtdauer, die Aufschlüsselung erfolgt auf Anforderung"
    },
    "answer": "B",
    "explanation": "Das Zeugnis muss Zeiten, Inhalte und Besonderheiten wie Teilzeit oder Unterbrechungen enthalten, weil davon die anrechenbare Zeit abhängt.",
    "id": 85
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Weiterzubildender beantragt bei seinem Befugten ein Zeugnis. Innerhalb welcher Frist ist es auf Antrag auszustellen?",
    "options": {
      "A": "Innerhalb von sechs Wochen",
      "B": "Innerhalb von sechs Monaten",
      "C": "Innerhalb von drei Monaten",
      "D": "Innerhalb eines Jahres nach Ende des Abschnitts"
    },
    "answer": "C",
    "explanation": "Auf Antrag ist das Zeugnis innerhalb von drei Monaten auszustellen. Scheidet der Weiterzubildende aus, ist es unverzüglich zu erstellen.",
    "id": 86
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Weiterzubildender verlässt die Klinik zum Monatsende. Wann muss der Befugte das Zeugnis ausstellen?",
    "options": {
      "A": "Innerhalb von drei Monaten nach dem Ausscheiden",
      "B": "Unverzüglich beim Ausscheiden",
      "C": "Mit der nächsten jährlichen Evaluation",
      "D": "Erst nach Zustimmung der neuen Weiterbildungsstätte"
    },
    "answer": "B",
    "explanation": "Beim Ausscheiden muss das Zeugnis unverzüglich ausgestellt werden, sonst verzögert sich der Wechsel und die Anrechnung. Die Dreimonatsfrist gilt für Anträge während der laufenden Weiterbildung.",
    "id": 87
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Stelle erteilt die Befugnis zur Weiterbildung in Mecklenburg-Vorpommern?",
    "options": {
      "A": "Das Landesamt für Gesundheit und Soziales",
      "B": "Die Kassenärztliche Vereinigung Mecklenburg-Vorpommern",
      "C": "Die Ärztekammer Mecklenburg-Vorpommern",
      "D": "Die Krankenhausgesellschaft des Landes"
    },
    "answer": "C",
    "explanation": "Befugnisse und Zulassungen von Weiterbildungsstätten sind Aufgabe der Landesärztekammer als Selbstverwaltungskörperschaft.",
    "id": 88
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Was ist ein Weiterbildungsplan im Sinne der WBO?",
    "options": {
      "A": "Liste der Richtzahlen, die bis zur Prüfung zu erbringen sind",
      "B": "Dienstplan, den die Klinik für die Weiterzubildenden erstellt",
      "C": "Gliederung der Weiterbildung nach Zeit und Inhalt",
      "D": "Verzeichnis der Weiterbildungsstätten eines Verbunds"
    },
    "answer": "C",
    "explanation": "Der Weiterbildungsplan legt fest, wann welche Inhalte vermittelt werden. Richtzahlen und Dienstpläne sind andere Instrumente.",
    "id": 89
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Chefarzt hat zwei Gebietsbefugnisse und möchte an einer dritten Klinik als Kooperationspartner eine weitere für dasselbe Gebiet. Wie ist die Lage?",
    "options": {
      "A": "Dritte Befugnis im Gebiet ist nicht möglich, höchstens zwei sind zulässig",
      "B": "Sie ist möglich, wenn die dritte Klinik im selben Landkreis liegt",
      "C": "Sie ist möglich, wenn zwei Weiterbildungsprogramme gemeinsam vorgelegt werden",
      "D": "Sie ist möglich, solange der Chefarzt seine Teilzeitquote anzeigt"
    },
    "answer": "A",
    "explanation": "Höchstens zwei Befugnisse im Gebiet sind erlaubt, unabhängig von Ort und Programm. Eine Vergrößerung ist nur durch die getrennte Grenze für Zusatz-Weiterbildungen möglich.",
    "id": 90
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Facharzt für Anästhesiologie hat zwei Gebietsbefugnisse und je eine Befugnis für Intensivmedizin und Notfallmedizin. Wie ist das einzuordnen?",
    "options": {
      "A": "Zulässig, denn zwei Gebietsbefugnisse und bis zu zwei Befugnisse für Zusatz-Weiterbildungen können nebeneinander bestehen",
      "B": "Unzulässig, weil insgesamt höchstens drei Befugnisse erlaubt sind",
      "C": "Unzulässig, weil Zusatz-Befugnisse bei fehlender Gebietsbefugnis erteilt werden",
      "D": "Zulässig, aber die Befugnisse für die Zusatz-Weiterbildungen müssen jährlich bei der Kammer neu beantragt werden"
    },
    "answer": "A",
    "explanation": "Die Grenzen gelten getrennt, eine Gesamtgrenze von drei Befugnissen kennt die WBO nicht.",
    "id": 91
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Warum kann ein Weiterbildungsverbund für Weiterzubildende sinnvoll sein?",
    "options": {
      "A": "Er verkürzt die Mindestzeit der Weiterbildung um ein Jahr",
      "B": "Er ersetzt die Pflicht zur Führung eines Logbuchs",
      "C": "Er stellt die Prüfung durch den Prüfungsausschuss der Kammer sicher und ersetzt die Beurteilung am Ende der Weiterbildung",
      "D": "Er verbindet Stätten mit unterschiedlichem Patientenspektrum und deckt so alle vorgeschriebenen Inhalte ab"
    },
    "answer": "D",
    "explanation": "Ein Verbund verbindet Stätten, die allein nicht alle Inhalte abdecken könnten. Mindestzeit, Logbuch und Prüfung bleiben davon unberührt.",
    "id": 92
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Anforderung an die Planung gilt für einen Weiterbildungsverbund?",
    "options": {
      "A": "Die einzelne Stätte muss die Inhalte des Gebiets für sich abdecken",
      "B": "Die Rotation darf höchstens zwei Stätten umfassen",
      "C": "Der Plan wird erst nach der Facharztprüfung bei der Kammer eingereicht",
      "D": "Rotation so planen, dass die Inhalte zusammen vermittelt werden"
    },
    "answer": "D",
    "explanation": "Die Stätten ergänzen einander, daher reicht es, wenn das Programm in der Summe alle Inhalte abdeckt.",
    "id": 93
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine Klinik hat ihre Fachabteilung zum Teil geschlossen und das Patientenspektrum ist so eingeengt, dass wesentliche Inhalte nicht mehr vermittelt werden können. Was kann die Kammer tun?",
    "options": {
      "A": "Die Zulassung als Weiterbildungsstätte widerrufen oder einschränken, weil Voraussetzungen entfallen sind",
      "B": "Die Zulassung zurücknehmen, weil sie von Anfang an rechtswidrig war",
      "C": "Die Zulassung unverändert lassen, bis die fünfjährige Überprüfung ansteht",
      "D": "Die Befugnis der dort tätigen Ärzte auf Zusatz-Weiterbildungen beschränken, bis die Abteilung neu geordnet ist"
    },
    "answer": "A",
    "explanation": "Der nachträgliche Wegfall von Voraussetzungen rechtfertigt den Widerruf oder eine Einschränkung, ohne die nächste Regelüberprüfung abzuwarten.",
    "id": 94
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Darf eine ambulante Praxis als Weiterbildungsstätte zugelassen werden?",
    "options": {
      "A": "Nein, Weiterbildung erfolgt an Krankenhäusern und Universitätsklinika",
      "B": "Ja, aber im Rahmen eines Verbunds mit einer Universitätsklinik",
      "C": "Ja, aber lediglich für Zusatz-Weiterbildungen",
      "D": "Ja, wenn Patienten, Ausstattung und Befugter dies tragen"
    },
    "answer": "D",
    "explanation": "Die WBO unterscheidet stationär und ambulant, auch ambulante Stätten sind möglich. Maßgeblich ist, ob die Inhalte vermittelt werden können.",
    "id": 95
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Vor einem Widerruf der Befugnis will die Kammer die Interessen der Betroffenen wahren. Welcher Schritt ist rechtlich geboten?",
    "options": {
      "A": "Die Betroffene wird nach der Entscheidung schriftlich informiert",
      "B": "Die Fachgesellschaft entscheidet gemeinsam mit der Kammer",
      "C": "Der Weiterzubildende stimmt dem Widerruf zu",
      "D": "Die Betroffene wird vor der Entscheidung angehört"
    },
    "answer": "D",
    "explanation": "Belastende Entscheidungen einer Behörde setzen grundsätzlich die vorherige Anhörung voraus. Eine Zustimmung der Fachgesellschaft oder des Weiterzubildenden wird nicht verlangt.",
    "id": 96
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Wer entscheidet über den Widerspruch gegen die Ablehnung einer Befugnis?",
    "options": {
      "A": "Die Ärztekammer als erlassende Stelle",
      "B": "Das Verwaltungsgericht im ersten Schritt",
      "C": "Der Gemeinsame Bundesausschuss",
      "D": "Die Bundesärztekammer als Dachorganisation"
    },
    "answer": "A",
    "explanation": "Wie bei Prüfungsbescheiden entscheidet die Kammer zunächst selbst über den Widerspruch. Erst danach steht der Rechtsweg offen.",
    "id": 97
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Wie oft sollte ein Weiterzubildender die Eintragungen in seinem Logbuch von seinem Befugten bestätigen lassen?",
    "options": {
      "A": "Mindestens vierteljährlich",
      "B": "Nach Abschluss des gesamten Gebiets",
      "C": "Nach Abschluss eines Abschnitts",
      "D": "Mindestens jährlich"
    },
    "answer": "D",
    "explanation": "Das Logbuch wird fortlaufend geführt und mindestens einmal im Jahr durch den Befugten bestätigt.",
    "id": 98
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Das Logbuch ist für die Zulassung zur Prüfung vorgeschrieben. In welcher Form wird es nach der WBO M-V geführt?",
    "options": {
      "A": "Als gedrucktes Heft der Ärztekammer, das beim Befugten verbleibt",
      "B": "Als Karteikarte in der Personalakte der Klinik",
      "C": "Elektronisch",
      "D": "Als Tabelle, die erst vor der Prüfung nachträglich erstellt wird"
    },
    "answer": "C",
    "explanation": "Die WBO sieht die elektronische Führung des Logbuchs mit fortlaufender Dokumentation vor.",
    "id": 99
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein befugter Arzt wird als Chefarzt in eine andere Klinik berufen. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Befugnis gilt personengebunden am neuen Ort weiter, eine Meldung genügt",
      "B": "Neu beantragen, denn die Befugnis ist an Stätte und Programm gebunden",
      "C": "Die Befugnis geht auf den Nachfolger an der alten Klinik über",
      "D": "Die Kammer verlängert die Befugnis nach dem Umzug von Amts wegen"
    },
    "answer": "B",
    "explanation": "Die Befugnis wird für ein Programm an einer zugelassenen Stätte erteilt. Wer wechselt, muss die Voraussetzungen für den neuen Ort nachweisen.",
    "id": 100
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Warum ist die Pflicht zur persönlichen Leitung der Weiterbildung für die Qualität bedeutsam?",
    "options": {
      "A": "Er muss sämtliche ärztlichen Tätigkeiten des Weiterzubildenden selbst durchführen",
      "B": "Der Befugte trägt die Verantwortung für Inhalte, Beurteilung und Zeugnis",
      "C": "Er muss ständig auf der Station anwesend sein, um Aufsicht zu führen",
      "D": "Er darf gleichzeitig eine begrenzte Zahl von Weiterzubildenden betreuen"
    },
    "answer": "B",
    "explanation": "Persönliche Leitung bedeutet Verantwortung, nicht Dauerpräsenz oder Einzelbetreuung. Mitwirkende Ärzte dürfen unterstützen.",
    "id": 101
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Aussage zu Zusatz-Weiterbildungen und Befugnissen trifft zu?",
    "options": {
      "A": "Zusatz-Weiterbildungen werden durch die Befugnis im Gebiet abgedeckt",
      "B": "Für Zusatz-Weiterbildungen gibt es eigene Befugnisse neben denen im Gebiet",
      "C": "Zusatz-Weiterbildungen werden ohne Befugnis in der Klinik vermittelt",
      "D": "Zusatz-Weiterbildungen sind an eine Mindestzahl von Weiterzubildenden gebunden"
    },
    "answer": "B",
    "explanation": "Zusatz-Weiterbildungen haben eigene Befugnisse. Die Befugnis im Gebiet deckt sie nicht ohne Weiteres mit ab.",
    "id": 102
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Oberarzt ist Facharzt seit zwölf Jahren, ständig in Vollzeit im Gebiet tätig und leitet eine Funktionseinheit. Er beantragt seine erste Befugnis. Welche Besonderheit gilt?",
    "options": {
      "A": "Er erhält wegen seiner langjährigen Erfahrung sofort eine Befugnis für die Dauer von fünf Jahren",
      "B": "Die Befugnis hängt davon ab, ob ein Chefarzt zustimmt",
      "C": "Er muss zuvor eine Weiterbildungskonferenz in der Ärztekammer besuchen",
      "D": "Die erste Befugnis wird grundsätzlich für ein Jahr erteilt, wenn die übrigen Voraussetzungen vorliegen"
    },
    "answer": "D",
    "explanation": "Auch bei viel Erfahrung gilt die Erstbefugnis grundsätzlich ein Jahr. Eine Zustimmung des Chefarztes oder Pflichtkurse sind nicht vorgesehen.",
    "id": 103
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Wer soll sich in einem Verbund nach der WBO um die Umsetzung des Programms kümmern?",
    "options": {
      "A": "Die beteiligten Befugten stimmen sich so ab, dass der Weiterzubildende die Inhalte in der vorgesehenen Reihenfolge erwirbt",
      "B": "Die Ärztekammer führt den Weiterzubildenden durch die Stationen",
      "C": "Der Weiterzubildende organisiert die Rotation selbst und meldet sie später",
      "D": "Der Verbundkoordinator trägt die Haftung für die ärztlichen Handlungen der beteiligten Weiterzubildenden während der Rotation"
    },
    "answer": "A",
    "explanation": "Die beteiligten Befugten sind für das gemeinsame Programm verantwortlich, nicht die Kammer oder der Weiterzubildende allein.",
    "id": 104
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Arzt im Weiterbildungsverbund hat im Vertrag mit Klinik A Urlaub von fünf Wochen im Kalenderjahr. Wie wirkt sich der Urlaub auf die Weiterbildungszeit aus?",
    "options": {
      "A": "Urlaub über zwei Wochen verlängert die Weiterbildung um den überschießenden Teil",
      "B": "Urlaub gilt nicht als Unterbrechung und verlängert die Weiterbildung nicht",
      "C": "Urlaub wird im Verbund nicht angerechnet, weil mehrere Stätten beteiligt sind",
      "D": "Urlaub muss vom Befugten im Zeugnis als Unterbrechung eingetragen werden"
    },
    "answer": "B",
    "explanation": "Urlaub ist keine Unterbrechung im Sinne der WBO. Auch kurze Unterbrechungen bis sechs Wochen im Kalenderjahr bleiben ohne Folgen.",
    "id": 105
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine Weiterzubildende war im Kalenderjahr durch Krankheit sieben Wochen abwesend. Was gilt?",
    "options": {
      "A": "Die gesamte Abwesenheit des Kalenderjahres wird nicht angerechnet",
      "B": "Zeit über sechs Wochen hinaus wird nicht angerechnet",
      "C": "Die Abwesenheit ist unbeachtlich, solange ein Arztbrief vorliegt",
      "D": "Der betroffene Weiterbildungsabschnitt beginnt von vorn"
    },
    "answer": "B",
    "explanation": "Unterbrechungen bis sechs Wochen pro Kalenderjahr sind unschädlich. Darüber hinausgehende Zeiten werden nicht angerechnet.",
    "id": 106
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Wie wirkt sich eine weitere Facharztweiterbildung auf die Mindestdauer aus?",
    "options": {
      "A": "Die Mindestdauer darf höchstens halbiert werden",
      "B": "Die Mindestdauer entfällt, wenn der erste Facharzt verwandt ist",
      "C": "Die Mindestdauer wird um höchstens drei Monate verkürzt",
      "D": "Die Mindestdauer bleibt unverändert, das Logbuch wird verkürzt"
    },
    "answer": "A",
    "explanation": "Die Anrechnung im zweiten Facharzt ist auf die Hälfte der Mindestdauer begrenzt.",
    "id": 107
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine Befugte hat die Voraussetzungen für ein Weiterbildungsprogramm erfüllt, das Programm ist aber unvollständig. Wie geht die Kammer vor?",
    "options": {
      "A": "Sie erteilt die Befugnis und prüft das Programm bei der nächsten Überprüfung der Stätte",
      "B": "Sie erteilt die Befugnis, verweist aber die Weiterbildung auf andere Stätten",
      "C": "Sie fordert Nachbesserung und erteilt die Befugnis erst, wenn zeitlicher und inhaltlicher Ablauf nachvollziehbar sind",
      "D": "Sie lehnt den Antrag endgültig ab und verbietet einen neuen Antrag für die Dauer von fünf Jahren"
    },
    "answer": "C",
    "explanation": "Das Programm ist Teil des Antrags. Fehlt es oder ist es lückenhaft, wird nachgebessert, bevor die Befugnis entsteht.",
    "id": 108
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Befugter möchte den Weiterzubildenden in den Intensivbereich einer Partnerklinik schicken, mit dem er nicht im Verbund steht. Wie kann der Abschnitt Teil der Weiterbildung werden?",
    "options": {
      "A": "Der Abschnitt ist anrechenbar, wenn die Partnerklinik ein Zertifikat der Fachgesellschaft besitzt",
      "B": "Der Abschnitt zählt, wenn der entsendende Befugte das Zeugnis ausstellt",
      "C": "Der Abschnitt ist ohne weitere Voraussetzung anrechenbar",
      "D": "Der Abschnitt wird nur anerkannt, wenn er bei einem Befugten in einer zugelassenen Stätte abgeleistet wird"
    },
    "answer": "D",
    "explanation": "Weiterbildung erfolgt bei einem Befugten in einer zugelassenen Stätte, nicht in einem beliebigen Partnerhaus.",
    "id": 109
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Funktion hat die Fachkommission der Kammer im Zusammenhang mit der Weiterbildung?",
    "options": {
      "A": "Sie berät den Vorstand und stellt Fachprüfer",
      "B": "Sie erteilt selbständig die Befugnisse an Weiterbildende",
      "C": "Sie führt die Facharztprüfungen ohne Beteiligung des Vorstands durch",
      "D": "Sie vergibt die Weiterbildungsstellen an die Kliniken des Landes"
    },
    "answer": "A",
    "explanation": "Fachkommissionen sind beratende Gremien des Vorstands und stellen die Fachprüfer.",
    "id": 110
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Ein Assistenzarzt vermisst Rückmeldung zu seinem Fortschritt. Wie lautet die richtige Empfehlung?",
    "options": {
      "A": "Die Kammer um eine Zwischenprüfung zum Stand der Weiterbildung bitten",
      "B": "Den Befugten zur Evaluation mit Strafzahlung auffordern",
      "C": "Auf die Facharztprüfung warten, weil dort der Stand geklärt wird",
      "D": "Das jährliche Gespräch einfordern und im Logbuch festhalten"
    },
    "answer": "D",
    "explanation": "Das Gespräch ist Teil der Befugtenpflichten, es wird mit dem Logbuch festgehalten.",
    "id": 111
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Aussage zur Dauer der Weiterbildungsabschnitte ist richtig?",
    "options": {
      "A": "Ein Abschnitt dauert mindestens sechs Monate",
      "B": "Ein Abschnitt dauert mindestens vier Wochen",
      "C": "Ein Abschnitt dauert mindestens drei Monate",
      "D": "Ein Abschnitt dauert mindestens ein Jahr"
    },
    "answer": "C",
    "explanation": "Die WBO verlangt Mindestdauer drei Monate pro Abschnitt für die Anrechnung.",
    "id": 112
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Folge hat es, wenn ein befugter Arzt das Weiterbildungsprogramm nicht einhält?",
    "options": {
      "A": "Der Weiterzubildende verliert seine gesamte Weiterbildungszeit",
      "B": "Die Stätte wird sofort aus dem Verbund ausgeschlossen",
      "C": "Die Kammer prüft einen Widerruf der Befugnis",
      "D": "Das Logbuch des Weiterzubildenden wird gelöscht"
    },
    "answer": "C",
    "explanation": "Mangelhafte Weiterbildung betrifft die Befugnis, nicht die Zeiten des Weiterzubildenden.",
    "id": 113
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Aussage zum Verzeichnis der Befugten dient der Transparenz?",
    "options": {
      "A": "Es enthält die Prüfungsergebnisse der Weiterzubildenden aus den letzten Prüfungsterminen der Kammer",
      "B": "Es nennt Befugte, Gebiet und Dauer der Befugnis, damit Weiterzubildende sich gezielt bewerben können",
      "C": "Es enthält die Gehälter an den Weiterbildungsstätten",
      "D": "Es ist der Aufsichtsbehörde vorbehalten"
    },
    "answer": "B",
    "explanation": "Das Verzeichnis dient der Orientierung der Weiterzubildenden.",
    "id": 114
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Wie ist die Meldung des Beginns einer Weiterbildung bei der Ärztekammer zu verstehen?",
    "options": {
      "A": "Sie ersetzt das Logbuch des Weiterzubildenden",
      "B": "Sie dient der Zuordnung von Befugtem, Stätte und Arzt",
      "C": "Sie ist eine Bewerbung um die Zulassung zur Prüfung",
      "D": "Sie ist für den Beginn der Anrechnung der Zeiten verzichtbar"
    },
    "answer": "B",
    "explanation": "Die Meldung ist ein Verwaltungsinstrument und ersetzt weder Logbuch noch Prüfungsantrag.",
    "id": 115
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Wer trägt die Verantwortung dafür, dass ein Weiterzubildender im Rotationsabschnitt in einer Praxis tatsächlich angeleitet wird?",
    "options": {
      "A": "Der Chefarzt der Klinik, mit der der Arbeitsvertrag besteht",
      "B": "Die Ärztekammer als Aufsichtsbehörde über die Verbünde",
      "C": "Der Weiterzubildende selbst durch eigenes Studium",
      "D": "Der Befugte der Praxis, in der der Abschnitt stattfindet"
    },
    "answer": "D",
    "explanation": "Die Verantwortung liegt bei dem Befugten der Stätte, an der der Abschnitt stattfindet.",
    "id": 116
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Eine Klinik möchte durch Verbund mit zwei Praxen die Weiterbildung ausweiten. Welche Aussage ist richtig?",
    "options": {
      "A": "Es genügt, dass die federführende Klinik zugelassen ist",
      "B": "Beteiligte Stätten müssen zugelassen, Befugte befugt sein",
      "C": "Die Praxen müssen eine Kooperationsvereinbarung unterschreiben",
      "D": "Die Befugnis der Klinik deckt Praxen im Verbund mit ab"
    },
    "answer": "B",
    "explanation": "Jeder beteiligte Abschnitt muss bei einem Befugten in einer zugelassenen Stätte stattfinden.",
    "id": 117
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Rolle hat der Befugte beim Antrag auf Zulassung zur Facharztprüfung?",
    "options": {
      "A": "Er meldet den Weiterzubildenden bei der Kammer zur Prüfung an und lädt ihn zum Termin ein",
      "B": "Er sitzt der Prüfung als Vorsitzender vor",
      "C": "Er bestätigt Zeiten und Inhalte im Logbuch und stellt Zeugnisse aus, die der Antrag belegt",
      "D": "Er legt die Prüfungsfragen fest"
    },
    "answer": "C",
    "explanation": "Die Zulassung entscheidet die Kammer anhand von Zeugnissen und Logbuch, die der Befugte erstellt.",
    "id": 118
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Zwei Kolleginnen teilen sich eine Stelle in einer Praxis und möchten die Weiterbildung gemeinsam übernehmen. Was muss die Kammer prüfen?",
    "options": {
      "A": "Ob eine der beiden Kolleginnen die Praxis führt",
      "B": "Ob beide zusammen die persönliche Leitung und die Betreuung des Weiterzubildenden sicherstellen können",
      "C": "Ob die Praxis mindestens zwei Weiterzubildende aufnimmt und beide Kolleginnen Fachärzte sind",
      "D": "Ob eine Kammer-Prüfung vorgeschaltet ist"
    },
    "answer": "B",
    "explanation": "Bei der gemeinsamen Befugnis ist entscheidend, dass die Weiterbildung insgesamt persönlich und kontinuierlich gewährleistet ist.",
    "id": 119
  },
  {
    "domain": "wbo_befugnis_staette",
    "question": "Welche Pflicht der Weiterbildungsstätten dient der Qualitätssicherung?",
    "options": {
      "A": "Die Stätte muss jährlich einen Bericht über die Facharztprüfungen vorlegen",
      "B": "Zulassungsvoraussetzungen erfüllen und die Überprüfung ermöglichen",
      "C": "Die Stätte muss Weiterzubildende einmal pro Quartal prüfen",
      "D": "Die Stätte muss die Weiterzubildenden auf Kosten der Kammer weiterbilden"
    },
    "answer": "B",
    "explanation": "Die Stätte hat die Zulassungsvoraussetzungen zu erhalten und an der Überprüfung mitzuwirken.",
    "id": 120
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Weiterzubildende fragt, wozu das Logbuch nach § 8 der Weiterbildungsordnung dient. Welche Antwort trifft zu?",
    "options": {
      "A": "Es dokumentiert fortlaufend die erworbenen Kompetenzen und Weiterbildungsinhalte und dient später als Nachweis gegenüber der Kammer.",
      "B": "Es fasst die gesamte Weiterbildung in einem Bericht zusammen, den der Arbeitgeber kurz vor dem Prüfungsantrag verfasst.",
      "C": "Es listet die zugelassenen Weiterbildungsstätten des Kammerbereichs auf und wird von der Kammer an Bewerber ausgegeben.",
      "D": "Es enthält die Bewertung der Persönlichkeit durch den Chefarzt und wird ohne Wissen der Weiterzubildenden an die Kammer geschickt."
    },
    "answer": "A",
    "explanation": "Das Logbuch ist eine laufende Dokumentation der Weiterbildung und wird mit dem Zulassungsantrag vorgelegt. Es ist weder ein nachträglicher Abschlussbericht noch ein Stättenverzeichnis oder ein heimliches Beurteilungsinstrument.",
    "id": 121
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Dr. Haase führt ihr Logbuch seit 18 Monaten, hat aber noch keine Bestätigung durch den Weiterbildungsbefugten eingeholt. Was ist daran zu beanstanden?",
    "options": {
      "A": "Die Bestätigung ist erst beim Antrag auf Zulassung zur Prüfung fällig, bis dahin genügen eigene Notizen der Weiterzubildenden.",
      "B": "Die Bestätigung erfolgt in einem Abstand von drei Jahren durch den Ärztlichen Direktor der jeweiligen Weiterbildungsstätte.",
      "C": "Die Ärztekammer bestätigt die Einträge zum Ende des Kalenderjahres selbst, sobald die Weiterzubildende sie digital einreicht.",
      "D": "Die Eintragungen sind mindestens jährlich vom Befugten zu bestätigen, diese Bestätigung fehlt hier bereits seit mehreren Monaten."
    },
    "answer": "D",
    "explanation": "Das Logbuch wird kontinuierlich geführt und mindestens jährlich durch den Weiterbildungsbefugten bestätigt. Eine Bestätigung erst am Ende oder durch Dritte ersetzt diese Pflicht nicht.",
    "id": 122
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Unterlagen muss die Ärztekammer nach der Weiterbildungsordnung bei der Entscheidung über die Zulassung zur Facharztprüfung heranziehen?",
    "options": {
      "A": "Ein Führungszeugnis und die Arbeitsverträge der letzten fünf Jahre, die Weiterbildungsinhalte werden erst in der Prüfung erfragt.",
      "B": "Die Abschlussnoten des Medizinstudiums und eine Bescheinigung über die Teilnahme an mindestens drei Fachkongressen im Gebiet.",
      "C": "Die Zeugnisse und sonstigen Nachweise einschließlich des Logbuchs, aus denen sich Zeiten und Inhalte der Weiterbildung ergeben.",
      "D": "Eine Stellungnahme des Berufsverbandes des Fachgebiets, die den Kenntnisstand der Bewerberin ohne weitere Nachweise bestätigt."
    },
    "answer": "C",
    "explanation": "Die Zulassung wird erteilt, wenn zeitliche und inhaltliche Anforderungen durch Zeugnisse und Nachweise einschließlich Logbuch belegt sind. Weitere Unterlagen dieser Art sind keine Zulassungsvoraussetzung.",
    "id": 123
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Arbeitgeber verweigert die Herausgabe des Logbuchs einer Weiterzubildenden an die Kammer mit dem Hinweis, es sei Betriebsinterna. Wie ist die Lage?",
    "options": {
      "A": "Betriebsinterna sind vor der Kammer geschützt, sie kann das Logbuch erst nach einem Gerichtsbeschluss einsehen.",
      "B": "Die Kammer darf das Logbuch anfordern, muss es aber nach der Einsicht binnen einer Woche an die Klinik zurückgeben.",
      "C": "Das Logbuch gehört dem Arbeitgeber, die Kammer erhält eine Zusammenfassung der Personalabteilung zur Akte.",
      "D": "Das Logbuch ist ein Nachweis der Weiterbildung, die Kammer darf es zur Prüfung des Weiterbildungsfortgangs anfordern."
    },
    "answer": "D",
    "explanation": "Das Logbuch dient der Kammer als Nachweis und wird von der Weiterzubildenden geführt. Eine Berufung auf Betriebsinterna ändert nichts daran, dass die Kammer es anfordern kann.",
    "id": 124
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Darf ein Logbuch elektronisch geführt werden?",
    "options": {
      "A": "Nein, die Kammer verlangt ein handschriftlich geführtes Heft mit Stempel der Weiterbildungsstätte.",
      "B": "Ja, dann entfällt aber die Bestätigung durch den Befugten, weil das System die Einträge selbst protokolliert.",
      "C": "Ja, eine elektronische Führung ist zulässig, die Bestätigung durch den Befugten bleibt erforderlich.",
      "D": "Nein, elektronische Logbücher sind erst nach einer gesonderten Genehmigung durch das Sozialministerium zulässig."
    },
    "answer": "C",
    "explanation": "Ein elektronisches Logbuch ist zulässig. Die inhaltliche Bestätigung durch den Weiterbildungsbefugten wird dadurch nicht überflüssig.",
    "id": 125
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Dr. Neumann beantragt am 14. Januar bei ihrem Befugten ein Weiterbildungszeugnis. Bis wann muss es nach der Weiterbildungsordnung spätestens ausgestellt sein?",
    "options": {
      "A": "Bis zum 14. April, denn auf Antrag ist das Zeugnis innerhalb von drei Monaten auszustellen.",
      "B": "Bis zum 14. Februar, denn das Zeugnis ist innerhalb eines Monats nach dem Antrag auszustellen.",
      "C": "Bis zum 14. Juli, denn die Frist beträgt sechs Monate und beginnt mit dem Zugang des Antrags.",
      "D": "Bis zum 28. Januar, denn die Weiterbildungsordnung sieht eine Frist von zwei Wochen vor."
    },
    "answer": "A",
    "explanation": "Das Zeugnis ist auf Antrag innerhalb von drei Monaten auszustellen. Ab dem 14. Januar ergibt sich somit der 14. April als spätester Termin.",
    "id": 126
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Assistenzarzt verlässt zum Monatsende die Weiterbildungsstätte. Was gilt für sein Zeugnis?",
    "options": {
      "A": "Das Zeugnis wird erst ausgestellt, wenn der Nachfolger seine Stelle angetreten und eingearbeitet ist.",
      "B": "Das Zeugnis wird gesammelt am Jahresende für alle Ausgeschiedenen erstellt und per Post zugesandt.",
      "C": "Das Zeugnis kann frühestens sechs Wochen nach dem Ausscheiden verlangt werden, vorher besteht kein Anspruch.",
      "D": "Beim Ausscheiden ist es unverzüglich auszustellen, die Dreimonatsfrist muss nicht abgewartet werden."
    },
    "answer": "D",
    "explanation": "Bei Ausscheiden ist das Zeugnis unverzüglich zu erteilen. Auf Antrag während der laufenden Weiterbildung gilt dagegen die Frist von drei Monaten.",
    "id": 127
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Angabe gehört zwingend in ein Weiterbildungszeugnis?",
    "options": {
      "A": "Dauer, Art und Umfang der Weiterbildung einschließlich Teilzeit und Unterbrechungen sowie die vermittelten Inhalte.",
      "B": "Die private Anschrift der Weiterzubildenden und eine Angabe über ihr Gehalt während der gesamten Weiterbildung.",
      "C": "Eine Liste aller Patienten, bei denen die Weiterzubildende an Behandlungen beteiligt war, mit Namen und Diagnosen.",
      "D": "Die Gesamtzahl der Nacht- und Wochenenddienste, aber keine Angaben zu den fachlichen Inhalten."
    },
    "answer": "A",
    "explanation": "Das Zeugnis belegt Zeiten und Inhalte der Weiterbildung, also Dauer, Art, Umfang, Teilzeit und Unterbrechungen. Gehalt und Patientendaten haben darin keinen Platz.",
    "id": 128
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Weiterzubildende wechselte innerhalb eines Verbundes von der Klinik A in die Praxis B. Wer stellt das Zeugnis für den Abschnitt in der Praxis aus?",
    "options": {
      "A": "Die Praxis B stellt das Zeugnis über ihren Abschnitt aus, die Klinik A über ihren eigenen Abschnitt.",
      "B": "Die Klinik A stellt ein Gesamtzeugnis für den ganzen Verbund aus, weil sie den Arbeitsvertrag hat.",
      "C": "Die Ärztekammer erstellt nach Abschluss des Verbundes ein gemeinsames Zeugnis für alle beteiligten Stätten.",
      "D": "Die Praxis B darf kein Zeugnis ausstellen, ihre Zeit wird im Logbuch ohne weitere Bestätigung angerechnet."
    },
    "answer": "A",
    "explanation": "Bei der Verbundweiterbildung besteht der Arbeitsvertrag mit einer Stätte, das Zeugnis stellt aber jeweils die Stätte aus, in der der Abschnitt absolviert wurde.",
    "id": 129
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Arzt arbeitete zwölf Monate mit 18 Wochenstunden bei einer Vollzeit von 40 Stunden. Wie wirkt sich das auf die Anrechnung aus?",
    "options": {
      "A": "Die Zeit wird zu 45 Prozent angerechnet, also entsprechend dem Verhältnis der geleisteten zu den üblichen Stunden.",
      "B": "Teilzeit muss mindestens die Hälfte der Wochenarbeitszeit betragen, mit 18 von 40 Stunden wird die Zeit nicht anerkannt.",
      "C": "Die Zeit wird voll angerechnet, wenn der Befugte im Zeugnis die Teilzeit vermerkt und die Inhalte bestätigt.",
      "D": "Die Zeit wird angerechnet, sobald ein Drittel der Wochenarbeitszeit erreicht ist und das Logbuch geführt wurde."
    },
    "answer": "B",
    "explanation": "Teilzeit ist nur anrechenbar, wenn sie mindestens die Hälfte der Wochenarbeitszeit beträgt. Bei 40 Stunden Vollzeit wären das mindestens 20 Stunden, 18 genügen nicht.",
    "id": 130
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Wirkung hat es, wenn ein Weiterbildungsbefugter das Zeugnis ohne Begründung nicht ausstellt?",
    "options": {
      "A": "Die Weiterzubildende muss warten, bis der Befugte in den Ruhestand tritt, denn ein Zeugnis ist nicht erzwingbar.",
      "B": "Das Logbuch ersetzt dann das Zeugnis, sodass die Zulassung zur Prüfung ohne Zeugnis möglich wird.",
      "C": "Die Weiterzubildende kann sich an die Kammer wenden, die auf die Ausstellung hinwirken und die Befugnis überprüfen kann.",
      "D": "Der Arbeitgeber stellt ersatzweise ein Arbeitszeugnis aus, das von der Kammer als gleichwertig gewertet wird."
    },
    "answer": "C",
    "explanation": "Das Zeugnis ist eine Pflicht des Befugten. Wird sie verletzt, kann die Kammer eingreifen, und im Extremfall kommen Maßnahmen gegen die Befugnis in Betracht.",
    "id": 131
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Kollege meint, wer sein Logbuch sorgfältig führe, brauche keine Zeugnisse. Was ist richtig?",
    "options": {
      "A": "Das Logbuch ersetzt die Zeugnisse, sobald es von allen Befugten mindestens zweimal bestätigt wurde.",
      "B": "Zeugnisse sind für Auslandsabschnitte nötig, im Inland genügt das geführte Logbuch.",
      "C": "Logbuch und Zeugnisse sind getrennte Nachweise, und die Kammer verlangt für die Zulassung beide.",
      "D": "Das Logbuch ist freiwillig, wenn alle Zeugnisse vorliegen, und wird auf ausdrückliche Bitte vorgelegt."
    },
    "answer": "C",
    "explanation": "Zeugnisse bestätigen Zeiten und Inhalte aus Sicht der Weiterbildungsstätte, das Logbuch dokumentiert die erworbenen Kompetenzen. Die Kammer prüft beides gemeinsam.",
    "id": 132
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Eintragung gehört typischerweise in ein Logbuch?",
    "options": {
      "A": "Der Wortlaut der Aufklärungsgespräche mit allen Patienten samt Unterschrift der Angehörigen.",
      "B": "Eine Kopie der Abrechnungsunterlagen der Station für den Zeitraum der gesamten Weiterbildung.",
      "C": "Die Zahl und Art durchgeführter Untersuchungs- und Behandlungsverfahren im Verhältnis zu den geforderten Richtzahlen.",
      "D": "Die Beurteilung der Kollegen über die Teamfähigkeit, die anonym durch die Pflegedienstleitung verfasst wird."
    },
    "answer": "C",
    "explanation": "Im Logbuch werden Kompetenzen und Verfahren dokumentiert, die mit Richtzahlen hinterlegt sind. Patientenakten, Abrechnungen und anonyme Beurteilungen gehören nicht hinein.",
    "id": 133
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Dr. Berger füllt ihr Logbuch erst zwei Wochen vor dem Prüfungsantrag für fünf Jahre rückwirkend aus. Wie ist das zu bewerten?",
    "options": {
      "A": "Es widerspricht der kontinuierlichen Dokumentation, und die Kammer kann die Bestätigungen prüfen.",
      "B": "Es ist unproblematisch, weil die Kammer das Datum der Abgabe, aber nicht den Zeitpunkt der Einträge prüft.",
      "C": "Es ist zulässig, sofern der Chefarzt auf der letzten Seite alle fünf Jahre pauschal gegenzeichnet.",
      "D": "Es führt zum Verlust der Facharztzulassung, ohne dass die Kammer eine Begründung geben muss."
    },
    "answer": "A",
    "explanation": "Das Logbuch ist laufend zu führen und mindestens jährlich zu bestätigen. Eine reine Nachschrift ist keine kontinuierliche Dokumentation, die Kammer kann weitere Nachweise verlangen.",
    "id": 134
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Wer führt das Logbuch, und wer bestätigt die Einträge?",
    "options": {
      "A": "Die Weiterzubildende führt es selbst, die Bestätigung gibt der zuständige Weiterbildungsbefugte.",
      "B": "Der Befugte führt es stellvertretend, die Weiterzubildende bestätigt am Jahresende, dass alles stimmt.",
      "C": "Die Personalabteilung führt es, der Betriebsrat bestätigt die Einträge in einer jährlichen Sitzung.",
      "D": "Die Kammer führt es zentral, die Weiterzubildende ergänzt es und der Befugte erhält eine Kopie."
    },
    "answer": "A",
    "explanation": "Das Logbuch ist Aufgabe der Weiterzubildenden, die Richtigkeit bestätigt der Befugte, der die Weiterbildung persönlich leitet.",
    "id": 135
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Fehlt bei einem Zulassungsantrag das Logbuch, obwohl es verlangt ist, was folgt daraus?",
    "options": {
      "A": "Die Kammer lädt dennoch zur Prüfung und fordert das Logbuch erst am Prüfungstag ein.",
      "B": "Die Kammer erteilt die Zulassung vorläufig und verlangt das Logbuch innerhalb von zehn Jahren nach.",
      "C": "Die Zulassung ist mangels Nachweis nicht möglich, die Ablehnung ist schriftlich zu begründen.",
      "D": "Die Kammer wertet die Bewerbung als zurückgezogen und teilt dies mündlich mit."
    },
    "answer": "C",
    "explanation": "Die Zulassung setzt den Nachweis der zeitlichen und inhaltlichen Anforderungen voraus. Wird sie abgelehnt, ist das schriftlich zu begründen.",
    "id": 136
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Der Befugte wird nach der Zulassung der Fälschung eines Zeugnisses überführt. Was kann die Kammer in Bezug auf die Anerkennung tun?",
    "options": {
      "A": "Sie kann die Anerkennung ohne Anhörung des Betroffenen kurzfristig widerrufen.",
      "B": "Sie muss die Anerkennung belassen, weil eine erteilte Urkunde rechtlich nicht mehr geändert werden darf.",
      "C": "Sie kann ein Bußgeld gegen die Klinik festsetzen, die Facharztbezeichnung bleibt unberührt.",
      "D": "Sie kann die Anerkennung zurücknehmen, wenn die Voraussetzungen fehlten, nach Anhörung."
    },
    "answer": "D",
    "explanation": "Die Rücknahme ist möglich, wenn die Voraussetzungen der Anerkennung nicht vorlagen. Vorher werden der Prüfungsausschuss und die betroffene Person angehört.",
    "id": 137
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Wie wird bei einer Weiterbildung in Teilzeit die verlängerte Dauer im Zeugnis berücksichtigt?",
    "options": {
      "A": "Es nennt den Teilzeitumfang, damit die Kammer die anrechenbare Zeit berechnen kann.",
      "B": "Das Zeugnis nennt die volle Dauer, die Teilzeit erfährt die Kammer erst bei der Prüfung.",
      "C": "Das Zeugnis enthält keine Angaben zur Arbeitszeit, weil dies im Arbeitsvertrag geregelt ist.",
      "D": "Das Zeugnis nennt Teilzeit bei Elternzeit, andere Gründe sind für die Kammer nicht relevant."
    },
    "answer": "A",
    "explanation": "Die Kammer muss Zeit und Umfang der Weiterbildung beurteilen können, daher gehören Teilzeit und Unterbrechungen ins Zeugnis.",
    "id": 138
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Wer entscheidet im Anerkennungsverfahren über die Bezeichnung \"Facharzt\" in Mecklenburg-Vorpommern?",
    "options": {
      "A": "Das Gesundheitsamt des Wohnortes entscheidet und die Kammer trägt die Bezeichnung ins Register ein.",
      "B": "Die Ärztekammer entscheidet nach bestandener Prüfung und stellt bei Erfolg eine Anerkennungsurkunde aus.",
      "C": "Der Prüfungsvorsitzende entscheidet ohne Beteiligung der Kammer und teilt dies dem Arbeitgeber der Bewerberin mit.",
      "D": "Die Landesregierung erteilt die Bezeichnung durch Verwaltungsakt auf Vorschlag des Prüfungsausschusses."
    },
    "answer": "B",
    "explanation": "Die Ärztekammer ist für Zulassung, Anerkennung und Urkunde zuständig. Der Vorsitzende teilt nur das Ergebnis der Prüfung mit.",
    "id": 139
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Arzt hat im Ausland eine Facharztweiterbildung abgeschlossen. Wozu dient die Prüfung der Gleichwertigkeit durch die Kammer?",
    "options": {
      "A": "Sie klärt, ob der Arzt die deutsche Staatsangehörigkeit besitzt oder in Kürze erwerben wird.",
      "B": "Sie klärt, ob die Klinik im Ausland von der deutschen Krankenhausgesellschaft zertifiziert war.",
      "C": "Sie klärt, ob der Arzt eine ausreichende Berufshaftpflichtversicherung für Deutschland abgeschlossen hat.",
      "D": "Sie klärt, ob die ausländische Weiterbildung in Inhalt und Dauer der deutschen Weiterbildung im Gebiet entspricht."
    },
    "answer": "D",
    "explanation": "Bei der Gleichwertigkeitsprüfung werden die Weiterbildungsinhalte und -zeiten mit den Anforderungen der Weiterbildungsordnung verglichen.",
    "id": 140
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Ärztin mit Facharzttitel aus einem anderen EU-Mitgliedstaat beantragt die Anerkennung in Mecklenburg-Vorpommern. Was trifft zu?",
    "options": {
      "A": "Der Titel gilt in Deutschland ohne Antrag, die Kammer wird gar nicht beteiligt.",
      "B": "Die Ärztin muss die gesamte deutsche Weiterbildung von Anfang an wiederholen.",
      "C": "Der Antrag ist beim Bundesgesundheitsministerium zu stellen, die Kammer hat keine Zuständigkeit.",
      "D": "Die Kammer prüft nach den EU- und EWR-Regeln anhand der Nachweise die Anerkennung."
    },
    "answer": "D",
    "explanation": "Für Abschlüsse aus EU und EWR gelten besondere Regeln der Weiterbildungsordnung mit Fristen. Die Kammer entscheidet auf Antrag nach Prüfung der Nachweise.",
    "id": 141
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Aussage über die Kenntnisprüfung für Drittstaatenabschlüsse trifft zu?",
    "options": {
      "A": "Sie ist ein schriftlicher Multiple-Choice-Test, der für alle Fachgebiete von der Bundesärztekammer zentral gestellt wird.",
      "B": "Sie wird vom Arbeitgeber der Bewerberin abgenommen und der Kammer schriftlich gemeldet.",
      "C": "Sie wird nach den Regeln über Prüfungsausschuss, Verfahren, Ergebnis und Wiederholung der Facharztprüfung durchgeführt.",
      "D": "Sie dauert sechs Stunden und besteht aus einem Praktikum auf einer Intensivstation."
    },
    "answer": "C",
    "explanation": "Für die Kenntnisprüfung verweist die Weiterbildungsordnung auf die Vorschriften der Facharztprüfung, also Ausschuss, Verfahren, Mitteilung und Wiederholung.",
    "id": 142
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Wann liegt bei einer Drittstaaten-Weiterbildung in der Regel ein wesentlicher Unterschied zur deutschen vor?",
    "options": {
      "A": "Wenn die Weiterbildung im Drittstaat in einer anderen Sprache als Deutsch durchgeführt wurde.",
      "B": "Wenn die Facharztweiterbildung im Drittstaat mindestens ein Jahr kürzer war als die deutsche Weiterbildung.",
      "C": "Wenn die Weiterbildung im Drittstaat an einer staatlichen und nicht an einer privaten Klinik stattfand.",
      "D": "Wenn die Weiterbildung im Drittstaat bereits länger als zehn Jahre zurückliegt und nicht mehr verwendet wurde."
    },
    "answer": "B",
    "explanation": "Als Regelbeispiel für einen wesentlichen Unterschied nennt die Weiterbildungsordnung eine mindestens ein Jahr kürzere Facharztweiterbildung.",
    "id": 143
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Die deutsche Mindestdauer im Gebiet beträgt 60 Monate, die Weiterbildung einer Bewerberin aus einem Drittstaat dauerte 50 Monate. Wie ist die Dauer zu bewerten?",
    "options": {
      "A": "Der Unterschied ist wesentlich, denn bereits ein Monat Abweichung begründet eine Kenntnisprüfung.",
      "B": "Der Unterschied ist wesentlich, denn es fehlen mehr als ein Jahr und zwei Monate der Weiterbildung.",
      "C": "Der Unterschied ist unerheblich, weil Weiterbildungszeiten aus Drittstaaten nicht verglichen werden.",
      "D": "Zehn Monate liegen unter einem Jahr, ein wesentlicher Unterschied folgt daraus in der Regel nicht."
    },
    "answer": "D",
    "explanation": "Nach der Regel ist eine mindestens ein Jahr kürzere Dauer ein wesentlicher Unterschied. 10 Monate bleiben darunter. Inhaltliche Unterschiede können dennoch geprüft werden.",
    "id": 144
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein deutscher Staatsangehöriger hat seine Facharztweiterbildung in einem Drittstaat absolviert. Welche Vorschriften gelten für die Anerkennung?",
    "options": {
      "A": "Wegen der deutschen Staatsangehörigkeit gilt das Verfahren für EU-Abschlüsse mit Fristen.",
      "B": "Die Anerkennung erfolgt ohne Prüfung, weil Deutsche im Ausland gleich qualifiziert sind.",
      "C": "Es gilt ein Sonderverfahren beim Auswärtigen Amt, das die Kammer noch bestätigt.",
      "D": "Maßgeblich ist der Ort des Erwerbs, es gelten die Drittstaatenregeln."
    },
    "answer": "D",
    "explanation": "Für die Gleichwertigkeit zählt der Ort und die Art der erworbenen Qualifikation, nicht die Staatsangehörigkeit.",
    "id": 145
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Was geschieht, wenn eine Bewerberin die Kenntnisprüfung zur Gleichwertigkeit nicht besteht?",
    "options": {
      "A": "Die Bewerberin darf die Prüfung am nächsten Tag ohne Auflagen wiederholen, bis sie besteht.",
      "B": "Die Bewerberin verliert endgültig die Möglichkeit der Anerkennung und erhält einen Bußgeldbescheid.",
      "C": "Die Wiederholungsregeln gelten entsprechend, frühestens nach drei Monaten ist sie möglich.",
      "D": "Die Prüfung gilt nach Ablauf eines Jahres als bestanden, wenn sie nicht erneut angetreten wird."
    },
    "answer": "C",
    "explanation": "Die Regeln der §§ 12 bis 16 gelten entsprechend. Die Wiederholung ist frühestens drei Monate nach der nicht bestandenen Prüfung möglich, sofern keine andere Auflage erteilt wurde.",
    "id": 146
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Bedeutung hat die Approbation für die Weiterbildung zum Facharzt?",
    "options": {
      "A": "Sie wird erst mit der bestandenen Facharztprüfung erteilt und ersetzt dann die Anerkennungsurkunde.",
      "B": "Sie ist Voraussetzung dafür, die Weiterbildung nach der Weiterbildungsordnung anrechenbar zu absolvieren.",
      "C": "Sie ist für Drittstaatler erforderlich, weil inländische Absolventen bereits mit dem Studium berechtigt sind.",
      "D": "Sie ersetzt das Logbuch, wenn die Weiterbildung in einer Universitätsklinik stattgefunden hat."
    },
    "answer": "B",
    "explanation": "Die Weiterbildung setzt eine Approbation voraus. Sie ist von der Anerkennung als Facharzt klar getrennt und ersetzt weder Prüfung noch Logbuch.",
    "id": 147
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Wofür sind Übergangsbestimmungen in einer neuen Weiterbildungsordnung vor allem gedacht?",
    "options": {
      "A": "Sie verbieten Ärzten, die vor dem Inkrafttreten begonnen haben, den Abschluss der Weiterbildung.",
      "B": "Sie schützen begonnene Weiterbildungen, indem sie festlegen, nach welchem Recht diese enden.",
      "C": "Sie legen die Gebühren für alle Verwaltungsverfahren der Kammer für die nächsten zehn Jahre fest.",
      "D": "Sie regeln die Wahl der Mitglieder der Fachkommissionen für die erste Amtszeit nach der Änderung."
    },
    "answer": "B",
    "explanation": "Übergangsbestimmungen sichern das Vertrauen von Ärzten, die ihre Weiterbildung noch nach dem bisherigen Recht begonnen haben.",
    "id": 148
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Ärztin aus einem Drittstaat soll in Deutschland ihre Approbation erhalten. Wie verhält sich die Fachsprachprüfung zur Facharztanerkennung?",
    "options": {
      "A": "Sie betrifft die Berufszulassung und ersetzt weder die Facharzt- noch die Gleichwertigkeitsprüfung.",
      "B": "Die Fachsprachprüfung ersetzt die Facharztprüfung, wenn sie mit sehr guten Ergebnissen bestanden wurde.",
      "C": "Die Fachsprachprüfung wird von der Prüfungskommission der Facharztprüfung im selben Termin abgenommen.",
      "D": "Die Fachsprachprüfung entfällt, sobald die Weiterbildung in einem Drittstaat mehr als fünf Jahre gedauert hat."
    },
    "answer": "A",
    "explanation": "Sprachliche Eignung gehört zur Berufszulassung. Die Facharztanerkennung ist ein eigenes Verfahren mit eigenen Voraussetzungen.",
    "id": 149
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Rolle spielt die Gleichwertigkeit nach § 10 für Weiterbildungsabschnitte, die in einem anderen Kammerbereich absolviert wurden?",
    "options": {
      "A": "Abschnitte aus anderen Kammerbereichen sind nicht anrechenbar, weil die Kammern ihre Weiterbildung getrennt führen.",
      "B": "Gleichwertige Abschnitte können auf Antrag angerechnet werden, die Kammer prüft dies anhand der vorgelegten Zeugnisse.",
      "C": "Abschnitte aus anderen Kammerbereichen werden ohne Prüfung angerechnet, wenn sie länger als ein Jahr dauerten.",
      "D": "Abschnitte werden angerechnet, wenn der Arbeitgeber dies im Arbeitsvertrag schriftlich zusagt."
    },
    "answer": "B",
    "explanation": "Die Anrechnung setzt Gleichwertigkeit mit den Anforderungen der Weiterbildungsordnung voraus, die die Kammer anhand der Zeugnisse beurteilt.",
    "id": 150
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Bei der Verbundweiterbildung (§ 6a) arbeitet eine Weiterzubildende abwechselnd in einer Klinik und in einer Praxis. Was ist für die Dokumentation wichtig?",
    "options": {
      "A": "Jede Stätte bescheinigt ihren Abschnitt, und das Logbuch führt die Weiterbildung fort.",
      "B": "Es genügt das Zeugnis der federführenden Klinik, die Praxis bestätigt nichts schriftlich.",
      "C": "Je Stätte ist ein eigenes Logbuch zu führen, die Kammer erhält es erst nach zwei Jahren.",
      "D": "Die Dokumentation entfällt, weil der Verbund bereits durch die Kammer genehmigt wurde."
    },
    "answer": "A",
    "explanation": "Zeugnisse stammen von der jeweiligen Stätte, das Logbuch bleibt die durchgehende Dokumentation der Weiterzubildenden.",
    "id": 151
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Was gilt für die Dokumentation einer Unterbrechung der Weiterbildung durch Krankheit von zehn Wochen innerhalb eines Kalenderjahres?",
    "options": {
      "A": "Sie muss nicht angegeben werden, weil Krankheitszeiten nach der Weiterbildungsordnung unschädlich sind.",
      "B": "Sie ist zu melden, führt aber zum Abbruch der Weiterbildung und zum Verlust des Logbuchs.",
      "C": "Sie ist im Logbuch einzutragen, im Zeugnis darf sie aber wegen des Datenschutzes nicht erscheinen.",
      "D": "Sie ist im Zeugnis anzugeben, Unterbrechungen über sechs Wochen im Jahr beeinflussen die Anrechnung."
    },
    "answer": "D",
    "explanation": "Unterbrechungen bis sechs Wochen je Kalenderjahr sind unschädlich. Längere Zeiten werden im Zeugnis ausgewiesen und können die Weiterbildungszeit verlängern.",
    "id": 152
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Dr. Kaya hat 18 Monate in Elternzeit verbracht. Welche Aussage zur Dokumentation und Weiterbildungsdauer ist richtig?",
    "options": {
      "A": "Sie ist als Unterbrechung auszuweisen, zählt nicht als Weiterbildungszeit und verschiebt den Termin.",
      "B": "Die Zeit zählt als volle Weiterbildung, wenn Dr. Kaya das Logbuch weiter ausfüllt.",
      "C": "Die Zeit wird zur Hälfte angerechnet, ohne dass es auf Nachweise ankommt.",
      "D": "Die Zeit darf nicht erwähnt werden, weil Elternzeit aus Datenschutzgründen nicht im Zeugnis erscheinen darf."
    },
    "answer": "A",
    "explanation": "Weiterbildungszeit setzt eine hauptberufliche Tätigkeit in der Weiterbildung voraus. Längere Unterbrechungen sind auszuweisen und verlängern die Dauer.",
    "id": 153
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Wer darf als Aussteller eines Weiterbildungszeugnisses auftreten?",
    "options": {
      "A": "Ein Oberarzt der Abteilung, auch wenn er keine Befugnis für das Gebiet besitzt.",
      "B": "Die Geschäftsführung der Klinik, die ihre Mitarbeitenden gegenüber der Kammer vertritt.",
      "C": "Der befugte Arzt, der die Weiterbildung persönlich geleitet hat.",
      "D": "Ein Kollege, der gleichzeitig Mitglied der Prüfungskommission der Kammer ist."
    },
    "answer": "C",
    "explanation": "Die Befugnis ist an die Person und das Gebiet gebunden, und die Befugte leitet die Weiterbildung persönlich. Nur sie bestätigt die Inhalte im Zeugnis.",
    "id": 154
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welchen Zweck erfüllt die Niederschrift über die Prüfung im Zusammenhang mit der Anerkennung?",
    "options": {
      "A": "Sie ersetzt das Logbuch und muss von der Weiterzubildenden geführt werden.",
      "B": "Sie enthält die Zeugnisse der Weiterbildungsstätten und wird von diesen an die Kammer geschickt.",
      "C": "Sie wird bei bestandener Prüfung angefertigt und danach vernichtet.",
      "D": "Sie hält den Verlauf und das Ergebnis der Prüfung fest und dient als Grundlage für Urkunde oder Bescheid."
    },
    "answer": "D",
    "explanation": "Über die Prüfung ist eine Niederschrift anzufertigen. Sie dokumentiert das Verfahren und das Ergebnis, auf das sich Anerkennung oder Ablehnung stützen.",
    "id": 155
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Kenntnisprüfung wird einer Ärztin aus einem Drittstaat auferlegt. Wer besetzt den Prüfungsausschuss?",
    "options": {
      "A": "Ein einzelner Prüfer der Kammer führt die Prüfung durch, weitere Mitglieder sind ausgeschlossen.",
      "B": "Es gelten die Facharztprüfungsregeln: Vorsitzender und mindestens zwei weitere Fachärzte.",
      "C": "Der Ausschuss besteht aus Vertretern des Arbeitgebers und der Gewerkschaft mit Stimmrecht.",
      "D": "Der Ausschuss besteht aus einem Juristen, einem Pflegedirektor und einem Verwaltungsangestellten."
    },
    "answer": "B",
    "explanation": "Für die Kenntnisprüfung gelten die §§ 13 bis 16 entsprechend, also die Besetzung des Ausschusses mit Vorsitzendem und mindestens zwei Fachärzten.",
    "id": 156
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Prüfungsausschuss tagt in der Kenntnisprüfung. Wie wird entschieden, wenn zwei Mitglieder dafür und zwei dagegen stimmen?",
    "options": {
      "A": "Die Prüfung gilt dann als bestanden, weil kein Mitglied eine Mehrheit gegen die Bewerberin erreicht hat.",
      "B": "Die Prüfung gilt als nicht bestanden, weil bei Gleichstand die Bewerberin die Beweislast trägt.",
      "C": "Bei Gleichstand entscheidet die Stimme des Vorsitzenden, weil mit einfacher Mehrheit beschlossen wird.",
      "D": "Die Prüfung wird mit einem zweiten Ausschuss wiederholt, der die Stimmen neu zählt."
    },
    "answer": "C",
    "explanation": "Der Ausschuss entscheidet mit einfacher Mehrheit. Bei Gleichheit entscheidet die Stimme des Vorsitzenden.",
    "id": 157
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Weiterzubildende hat die ersten zwei Jahre im Ausland in einem Drittstaat verbracht. Sie möchte diese Zeit auf ihre deutsche Facharztweiterbildung anrechnen lassen. Was ist nötig?",
    "options": {
      "A": "Es genügt eine Selbstauskunft im Logbuch, die Kammer prüft nicht weiter.",
      "B": "Sie muss Gleichwertigkeit nachweisen, die Kammer entscheidet über die Anrechnung.",
      "C": "Die Anrechnung ist ausgeschlossen, weil Zeiten außerhalb Deutschlands nicht berücksichtigt werden.",
      "D": "Die Anrechnung erfolgt durch den Chefarzt der neuen Klinik, die Kammer erhält eine Mitteilung."
    },
    "answer": "B",
    "explanation": "Auslandszeiten können anrechenbar sein, wenn sie den inländischen Anforderungen gleichwertig sind. Die Entscheidung trifft die Kammer.",
    "id": 158
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Antrag auf Anerkennung wird abgelehnt. Welche Anforderung gilt für den Bescheid?",
    "options": {
      "A": "Sie ist schriftlich zu begründen, und gegen den Bescheid ist Widerspruch möglich.",
      "B": "Eine mündliche Mitteilung am Telefon genügt, eine Begründung ist auf Nachfrage erforderlich.",
      "C": "Eine Ablehnung ist nicht anfechtbar, weil die Kammer nach Ermessen entscheidet.",
      "D": "Eine Ablehnung erfolgt durch den Arbeitgeber, der die Kammer lediglich informiert."
    },
    "answer": "A",
    "explanation": "Ablehnungen sind schriftlich zu begründen. Bei Nichtbestehen der Prüfung ergeht ein schriftlicher rechtsmittelfähiger Bescheid, über den Widerspruch die Kammer entscheidet.",
    "id": 159
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Die Weiterzubildende Frau Dr. Lund hat ein Zeugnis erhalten, das eine Unterbrechung von acht Wochen nicht erwähnt. Was ist richtig?",
    "options": {
      "A": "Das Zeugnis ist ausreichend, denn Unterbrechungen unter drei Monaten werden nicht gemeldet.",
      "B": "Es ist unvollständig, denn Unterbrechungen gehören hinein, weil die Kammer die Zeit daran misst.",
      "C": "Das Zeugnis ist ausreichend, weil der Arbeitgeber über Fehlzeiten informiert wird.",
      "D": "Das Zeugnis ist fehlerhaft, weil es neben Unterbrechungen auch die Urlaubstage einzeln aufführen müsste."
    },
    "answer": "B",
    "explanation": "Unterbrechungen sind im Zeugnis anzugeben. Sie können die Weiterbildungsdauer beeinflussen, und Urlaub zählt nicht als Unterbrechung.",
    "id": 160
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Facharzt aus einem EU-Staat hat einen Titel, der dem deutschen Gebiet nicht eins zu eins entspricht. Wie geht die Kammer vor?",
    "options": {
      "A": "Sie lehnt den Antrag ohne Prüfung ab, weil abweichende Titel nicht anerkannt werden.",
      "B": "Sie vergleicht Inhalt und Dauer und kann Ausgleichsmaßnahmen verlangen.",
      "C": "Sie erkennt den Titel an, ohne Inhalte zu vergleichen, weil EU-Recht dies vorschreibe.",
      "D": "Sie verweist die Antragstellerin an die Bundesärztekammer, die einen Titel ausstellt."
    },
    "answer": "B",
    "explanation": "Die Gleichwertigkeitsprüfung vergleicht Inhalte und Dauer. Bei wesentlichen Unterschieden kommen Ausgleichsmaßnahmen in Betracht.",
    "id": 161
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Bedeutung hat die Anerkennungsurkunde für die Bezeichnung?",
    "options": {
      "A": "Mit der Urkunde wird die Befugnis zur Weiterbildung anderer Ärzte im Gebiet erteilt.",
      "B": "Mit der Urkunde wird die Zulassung zur Kassenärztlichen Vereinigung verliehen.",
      "C": "Mit der Urkunde wird die Approbation erneuert, die sonst nach fünf Jahren abliefe.",
      "D": "Sie bestätigt nach bestandener Prüfung das Recht zum Führen der Bezeichnung."
    },
    "answer": "D",
    "explanation": "Die Urkunde dokumentiert die Anerkennung und damit das Recht, die Bezeichnung zu führen. Befugnis und Kassenzulassung sind eigene Verfahren.",
    "id": 162
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Ein Prüfungsantrag enthält Zeugnisse, aber ein Zeugnis ist vom Befugten nicht unterschrieben. Wie reagiert die Kammer?",
    "options": {
      "A": "Sie wertet das Zeugnis als gültig, weil die Unterschrift im Logbuch ersatzweise genügt.",
      "B": "Sie lädt die Bewerberin zur Prüfung und holt die Unterschrift am Prüfungstag selbst ein.",
      "C": "Sie verlangt eine ordnungsgemäße Bescheinigung nach, denn Nachweise sind Voraussetzung.",
      "D": "Sie erklärt den gesamten Antrag für verwirkt und verhängt eine Sperrfrist von zwei Jahren."
    },
    "answer": "C",
    "explanation": "Nachweise müssen belegen, dass die Anforderungen erfüllt sind. Ein unvollständiges Zeugnis wird nachgefordert, bevor über die Zulassung entschieden wird.",
    "id": 163
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Wie unterscheiden sich Logbuch und Weiterbildungsplan?",
    "options": {
      "A": "Das Logbuch beschreibt die geplante Weiterbildung, der Plan dokumentiert nachträglich die erbrachten Leistungen.",
      "B": "Das Logbuch wird von der Kammer geführt, der Weiterbildungsplan von der Weiterzubildenden.",
      "C": "Das Logbuch dokumentiert den tatsächlichen Erwerb, der Plan beschreibt die geplante Weiterbildung.",
      "D": "Das Logbuch und der Weiterbildungsplan sind zwei Namen für denselben Nachweis."
    },
    "answer": "C",
    "explanation": "Der Plan legt zeitlich und inhaltlich fest, wie die Weiterbildung gegliedert ist. Das Logbuch hält fest, was tatsächlich erworben wurde.",
    "id": 164
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Ärztin beantragt die Anerkennung eines Facharzttitels, den sie in einem Drittstaat erworben hat, und legt unvollständige Unterlagen vor. Was darf die Kammer?",
    "options": {
      "A": "Sie kann ergänzende Nachweise verlangen oder die Gleichwertigkeit durch eine Kenntnisprüfung feststellen lassen.",
      "B": "Sie muss die Anerkennung ohne Prüfung erteilen, weil unvollständige Unterlagen zu Gunsten der Antragstellerin wirken.",
      "C": "Sie muss den Antrag endgültig ablehnen und darf keine weitere Frist setzen.",
      "D": "Sie darf den Arbeitgeber der Ärztin um die fehlenden Dokumente bitten."
    },
    "answer": "A",
    "explanation": "Die Beweislast für die Gleichwertigkeit liegt bei der Antragstellerin. Fehlende Unterlagen können nachgefordert oder durch eine Kenntnisprüfung ausgeglichen werden.",
    "id": 165
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Der Befugte bestätigt im Logbuch Kompetenzen, die die Weiterzubildende noch nicht erworben hat. Wie ist das zu werten?",
    "options": {
      "A": "Es ist eine zulässige Förderung, weil die Weiterzubildende die Kompetenz später ohnehin erwirbt.",
      "B": "Es betrifft das Verhältnis der beiden, die Kammer hat keinen Anlass zum Eingreifen.",
      "C": "Es ist rechtlich unerheblich, wenn die Weiterzubildende die Prüfung später besteht.",
      "D": "Es ist ein Pflichtverstoß des Befugten, der seine Befugnis gefährden kann."
    },
    "answer": "D",
    "explanation": "Bestätigungen müssen der Wahrheit entsprechen. Falsche Bestätigungen verletzen Pflichten des Befugten und können die Befugnis gefährden.",
    "id": 166
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Folge hat es, wenn bei der Prüfung der Gleichwertigkeit festgestellt wird, dass kein wesentlicher Unterschied besteht?",
    "options": {
      "A": "Die Weiterbildung wird anerkannt, aber die Antragstellerin muss trotzdem die gesamte Facharztprüfung ablegen.",
      "B": "Die Weiterbildung wird anerkannt, ohne dass eine Kenntnisprüfung oder weitere Ausgleichsmaßnahme erforderlich ist.",
      "C": "Die Weiterbildung wird abgelehnt, weil Gleichwertigkeit bei identischen Inhalten zu bejahen ist.",
      "D": "Die Weiterbildung wird zur Hälfte anerkannt, die andere Hälfte ist nachzuholen."
    },
    "answer": "B",
    "explanation": "Ohne wesentlichen Unterschied entfällt die Notwendigkeit eines Ausgleichs. Die Anerkennung kann dann erteilt werden.",
    "id": 167
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Aussage zur Zusammenarbeit der Kammern bei der Anerkennung trifft zu?",
    "options": {
      "A": "Die Kammern entscheiden völlig unabhängig, Auflagen anderer Kammern haben keine Bedeutung.",
      "B": "Auflagen einer anderen Kammer sind bei der Wiederholung zu beachten.",
      "C": "Eine Auflage gilt im Kammerbereich, in dem sie erteilt wurde, und erlischt beim Umzug.",
      "D": "Eine Kammer darf Auflagen einer anderen Kammer eigenmächtig aufheben, wenn der Arzt zuzieht."
    },
    "answer": "B",
    "explanation": "Für die Wiederholung gilt, dass Auflagen einer anderen Kammer auch hier gelten. So wird verhindert, dass ein Wechsel die Auflagen umgeht.",
    "id": 168
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Eine Weiterzubildende wechselt in ein anderes Bundesland und möchte ihre bisherigen Zeugnisse nutzen. Was gilt?",
    "options": {
      "A": "Die Zeugnisse verlieren ihre Gültigkeit, sobald die Weiterzubildende das Bundesland verlässt.",
      "B": "Die Zeugnisse bleiben Nachweise, die neue Kammer prüft die Gleichwertigkeit.",
      "C": "Die Zeugnisse gelten ohne Prüfung, weil alle Weiterbildungsordnungen identisch sind.",
      "D": "Die Zeugnisse sind gültig, wenn die frühere Kammer sie in einem Gutachten bestätigt."
    },
    "answer": "B",
    "explanation": "Weiterbildungsordnungen sind weitgehend, aber nicht in jedem Detail gleich. Die aufnehmende Kammer prüft die Gleichwertigkeit der vorgelegten Nachweise.",
    "id": 169
  },
  {
    "domain": "wbo_logbuch_zeugnis_anerkennung",
    "question": "Welche Frist gilt nach der Weiterbildungsordnung für die Ladung zur Facharztprüfung nach der Zulassung?",
    "options": {
      "A": "Die Ladung erfolgt mindestens zwei Wochen vorher, der Termin in angemessener Frist nach der Zulassung.",
      "B": "Die Ladung muss mindestens vier Wochen vorher erfolgen, der Termin darf frühestens ein Jahr später liegen.",
      "C": "Die Ladung muss spätestens drei Tage vor der Prüfung zugestellt werden.",
      "D": "Die Ladung ist formfrei und kann am Prüfungstag mündlich ausgesprochen werden."
    },
    "answer": "A",
    "explanation": "Die Weiterbildungsordnung verlangt eine Ladung mindestens zwei Wochen vor dem Prüfungstermin. Der Termin richtet sich nach angemessener Frist nach der Zulassung.",
    "id": 170
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Eine Kollegin möchte als interessierte Zuhörerin bei der Facharztprüfung ihres Freundes anwesend sein. Wie ist die Rechtslage nach der WBO der Ärztekammer M-V?",
    "options": {
      "A": "Die Prüfung ist hausintern öffentlich, daher dürfen Kammermitglieder des Gebiets zuhören.",
      "B": "Zuhören ist erlaubt, wenn der Prüfling dem Vorsitzenden vor Beginn schriftlich zustimmt.",
      "C": "Die Prüfung ist nicht öffentlich, daher kann die Kollegin ohne besondere Funktion nicht teilnehmen.",
      "D": "Die Prüfung ist öffentlich, daher dürfen approbierte Kolleginnen als Gäste ohne Anmeldung und ohne besondere Funktion zuhören."
    },
    "answer": "C",
    "explanation": "Die Facharztprüfung ist nach § 14 WBO eine nicht öffentliche Prüfung. Eine allgemeine Öffentlichkeit oder eine Zustimmung des Prüflings ersetzt keine Funktion im Verfahren.",
    "id": 171
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Worauf kann sich die Prüfung nach der WBO der ÄK M-V erstrecken?",
    "options": {
      "A": "Auf alle vorgeschriebenen Weiterbildungsinhalte und auf die praktische Prüfung ärztlicher Fertigkeiten",
      "B": "Auf das Gebiet in seinen Grundzügen, praktische Fertigkeiten werden im Logbuch beurteilt",
      "C": "Auf die Inhalte des zuletzt absolvierten Weiterbildungsabschnitts und eine schriftliche Fallbearbeitung",
      "D": "Auf die Richtzahlen des Logbuchs, die der Prüfungsausschuss einzeln mündlich abfragt"
    },
    "answer": "A",
    "explanation": "Die Prüfung ist ein mündliches Fachgespräch, das sich auf alle vorgeschriebenen Weiterbildungsinhalte erstrecken kann. Zusätzlich ist eine praktische Prüfung ärztlicher Fertigkeiten möglich. Die Richtzahlen werden über das Logbuch nachgewiesen, nicht abgefragt.",
    "id": 172
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wie lange dauert die Prüfung für eine Facharztkompetenz mindestens?",
    "options": {
      "A": "Mindestens 90 Minuten",
      "B": "Mindestens 45 Minuten",
      "C": "Mindestens 30 Minuten",
      "D": "Mindestens 60 Minuten"
    },
    "answer": "D",
    "explanation": "Nach § 14 Abs. 2 WBO dauert die Prüfung für Facharzt und Schwerpunkt mindestens 60 Minuten. Die 30 Minuten gelten für Zusatz-Weiterbildung und Fachkunde.",
    "id": 173
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Assistenzarzt bereitet sich auf die Prüfung zur Zusatz-Weiterbildung Palliativmedizin vor und fragt nach der Mindestdauer. Was gilt?",
    "options": {
      "A": "Die Prüfung dauert mindestens 60 Minuten wie beim Facharzt.",
      "B": "Die Prüfung dauert mindestens 20 Minuten bei bestätigtem Logbuch.",
      "C": "Die Prüfung dauert mindestens 30 Minuten.",
      "D": "Die Prüfung dauert mindestens 45 Minuten pro Teilgebiet."
    },
    "answer": "C",
    "explanation": "Für Zusatz-Weiterbildung und Fachkunde sieht § 14 Abs. 2 WBO eine Mindestdauer von 30 Minuten vor. Die 60 Minuten sind Facharzt und Schwerpunkt vorbehalten, und das Logbuch verkürzt die Dauer nicht.",
    "id": 174
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Für welche Prüfung nennt die WBO eine Mindestdauer von 60 Minuten?",
    "options": {
      "A": "Für Facharzt und Schwerpunkt",
      "B": "Für Facharzt und Zusatz-Weiterbildung",
      "C": "Für Zusatz-Weiterbildung und Fachkunde",
      "D": "Für Schwerpunkt und Fachkunde"
    },
    "answer": "A",
    "explanation": "Facharzt und Schwerpunkt haben mindestens 60 Minuten, Zusatz-Weiterbildung und Fachkunde mindestens 30 Minuten. Mischformen wie in den anderen Antworten sind in § 14 Abs. 2 nicht vorgesehen.",
    "id": 175
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Aussage zur Prüfungsdauer nach § 14 Abs. 2 WBO ist FALSCH?",
    "options": {
      "A": "Die Prüfung für den Facharzt dauert mindestens 60 Minuten.",
      "B": "Die Prüfung für den Schwerpunkt dauert mindestens 60 Minuten.",
      "C": "Die Prüfung für die Fachkunde dauert mindestens 60 Minuten.",
      "D": "Die Prüfung für die Zusatz-Weiterbildung dauert mindestens 30 Minuten."
    },
    "answer": "C",
    "explanation": "Die Fachkunde gehört wie die Zusatz-Weiterbildung zu den kürzeren Prüfungen mit mindestens 30 Minuten. Die übrigen Angaben entsprechen der Regelung.",
    "id": 176
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Prüfungsausschuss beendet das Fachgespräch zur Facharztanerkennung nach 45 Minuten, weil alle Mitglieder zufrieden sind. Was ist dazu zu sagen?",
    "options": {
      "A": "Die Mindestdauer von 60 Minuten wurde unterschritten, das Vorgehen entspricht nicht der WBO.",
      "B": "Das ist zulässig, da die Dauer des Fachgesprächs vom Einvernehmen des Ausschusses abhängt.",
      "C": "Das ist zulässig, sofern die praktische Prüfung die Zeit ausgleicht.",
      "D": "Das ist zulässig, wenn der Prüfling sich bereits im Logbuch bewährt hat."
    },
    "answer": "A",
    "explanation": "Für den Facharzt gilt eine Mindestdauer von 60 Minuten. Weder Zufriedenheit des Ausschusses noch ein gutes Logbuch noch eine praktische Prüfung heben diese Untergrenze auf.",
    "id": 177
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Frist gilt für die Ladung zur Prüfung?",
    "options": {
      "A": "Die Ladung muss mindestens eine Woche vor dem Prüfungstermin erfolgen.",
      "B": "Die Ladung muss mindestens zwei Wochen vor dem Prüfungstermin erfolgen.",
      "C": "Die Ladung muss mindestens vier Wochen vor dem Prüfungstermin erfolgen.",
      "D": "Die Ladung muss mindestens drei Monate vor dem Prüfungstermin erfolgen."
    },
    "answer": "B",
    "explanation": "§ 14 Abs. 1 WBO verlangt eine Ladung mindestens zwei Wochen vor der Prüfung. Der Termin selbst wird in angemessener Frist nach der Zulassung festgesetzt.",
    "id": 178
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Dr. Weber erhält die Ladung zur Facharztprüfung am 2. März. Die Prüfung ist für den 12. März angesetzt. Wie ist das zu bewerten?",
    "options": {
      "A": "Die Frist ist gewahrt, wenn Dr. Weber dem Termin telefonisch zustimmt.",
      "B": "Die Ladungsfrist von mindestens zwei Wochen ist nicht gewahrt, der Termin ist zu früh angesetzt.",
      "C": "Die Frist gilt bei Zusatz-Weiterbildungen, beim Facharzt gilt eine längere.",
      "D": "Die Frist ist gewahrt, weil zehn Tage für eine Ladung zur Prüfung genügen, wenn der Termin angemessen ist."
    },
    "answer": "B",
    "explanation": "Zwischen dem 2. und dem 12. März liegen nur zehn Tage, verlangt sind mindestens 14. Die Frist gilt für alle Prüfungsarten, und eine mündliche Absprache ändert die gesetzte Mindestfrist nicht.",
    "id": 179
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Zugestellt wird eine Ladung zur Prüfung am 3. März. Welcher ist der früheste zulässige Prüfungstermin?",
    "options": {
      "A": "31. März, weil vier Wochen zwischen Ladung und Prüfung liegen müssen",
      "B": "3. Juni, weil drei Monate zwischen Ladung und Prüfung liegen müssen",
      "C": "10. März, weil eine Woche zwischen Ladung und Prüfung ausreichend ist und die Frist damit gewahrt bleibt",
      "D": "17. März, weil mindestens zwei Wochen zwischen Ladung und Prüfung liegen müssen"
    },
    "answer": "D",
    "explanation": "Zwei Wochen nach dem 3. März ist der 17. März. Kürzere Fristen verletzen § 14 Abs. 1 WBO, längere Fristen sind nicht verlangt.",
    "id": 180
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wann setzt die Ärztekammer den Prüfungstermin nach der Zulassung an?",
    "options": {
      "A": "Erst nach Ablauf von mindestens sechs Monaten nach der Zulassung",
      "B": "Innerhalb von genau vier Wochen nach der Zulassung zur Prüfung",
      "C": "In angemessener Frist nach der Zulassung zur Prüfung",
      "D": "Zum nächsten Quartalsbeginn, der auf die Zulassung folgt"
    },
    "answer": "C",
    "explanation": "§ 14 Abs. 1 WBO spricht von einem Termin in angemessener Frist nach der Zulassung. Feste Fristen wie vier Wochen oder Quartalstermine nennt die Regelung nicht.",
    "id": 181
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wer entscheidet über die Zulassung zur Prüfung?",
    "options": {
      "A": "Der einzelne Weiterbildungsbefugte",
      "B": "Die Aufsichtsbehörde des Landes",
      "C": "Der Prüfungsausschuss am Prüfungstag",
      "D": "Die Ärztekammer"
    },
    "answer": "D",
    "explanation": "Nach § 12 Abs. 1 WBO entscheidet die Ärztekammer über die Zulassung. Der Befugte stellt das Zeugnis aus, der Prüfungsausschuss prüft erst nach der Zulassung.",
    "id": 182
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Unter welcher Bedingung erteilt die Ärztekammer die Zulassung zur Prüfung?",
    "options": {
      "A": "Wenn der Antragsteller mindestens fünf Jahre in einem Krankenhaus gearbeitet hat",
      "B": "Wenn der Weiterbildungsbefugte die Prüfungsreife mündlich gegenüber dem Vorsitzenden der Prüfungskommission bestätigt und das Logbuch nachreicht",
      "C": "Wenn die zeitlichen und inhaltlichen Anforderungen durch Zeugnisse und Nachweise einschließlich Logbuch belegt sind",
      "D": "Wenn der Antragsteller eine Gebühr entrichtet und eine Kammermitgliedschaft besitzt"
    },
    "answer": "C",
    "explanation": "§ 12 Abs. 1 WBO knüpft die Zulassung an belegte zeitliche und inhaltliche Anforderungen. Belege sind Zeugnisse und Nachweise einschließlich Logbuch nach § 8 Abs. 1. Die anderen Bedingungen stehen dort nicht.",
    "id": 183
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Antragsteller legt zur Zulassung alle Zeugnisse vor, kann aber kein Logbuch einreichen. Wie wird die Kammer in der Regel entscheiden?",
    "options": {
      "A": "Sie lässt zu, weil die Zeugnisse der Befugten das Logbuch vollwertig ersetzen.",
      "B": "Sie lehnt ab, da die Anforderungen ohne Logbuch nicht belegt sind.",
      "C": "Sie verschiebt die Entscheidung, bis der Prüfungsausschuss das Logbuch verlangt.",
      "D": "Sie lässt zu und fordert das Logbuch am Prüfungstag nach."
    },
    "answer": "B",
    "explanation": "Nach § 12 Abs. 1 WBO müssen die Nachweise einschließlich Logbuch die Anforderungen belegen. Ohne Logbuch fehlt ein vorgeschriebener Nachweis, die Zulassung kann nicht erteilt werden.",
    "id": 184
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wie muss die Ablehnung eines Antrags auf Zulassung zur Prüfung mitgeteilt werden?",
    "options": {
      "A": "Schriftlich und mit einer Begründung",
      "B": "Per einfacher E-Mail ohne weitere Begründung",
      "C": "Mündlich im Rahmen eines Beratungsgesprächs",
      "D": "Durch öffentliche Bekanntmachung im Ärzteblatt"
    },
    "answer": "A",
    "explanation": "§ 12 Abs. 2 WBO verlangt für Ablehnung und Rücknahme der Zulassung eine schriftliche Begründung. Das schützt den Antragsteller und erlaubt ihm, gegen die Entscheidung vorzugehen.",
    "id": 185
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Die Kammer nimmt eine bereits erteilte Zulassung zur Prüfung zurück, weil sich ein Nachweis als unvollständig herausstellt. Was ist formal erforderlich?",
    "options": {
      "A": "Ein Gutachten der Aufsichtsbehörde über den Antragsteller",
      "B": "Ein Beschluss der Prüfungskommission mit einfacher Mehrheit",
      "C": "Die vorherige Zustimmung des Weiterbildungsbefugten",
      "D": "Eine schriftliche Begründung der Rücknahme"
    },
    "answer": "D",
    "explanation": "Nach § 12 Abs. 2 WBO bedürfen sowohl Ablehnung als auch Rücknahme der Zulassung einer schriftlichen Begründung. Weitere Zustimmungen oder Gutachten sind dort nicht vorgesehen.",
    "id": 186
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Frau Dr. Bauer möchte die Prüfung zu einer Zusatz-Weiterbildung ablegen, für die ein Facharzt vorgeschrieben ist, hat die Facharztanerkennung aber noch nicht. Was gilt?",
    "options": {
      "A": "Die Zulassung erfolgt erst nach der Anerkennung als Facharzt.",
      "B": "Die Zulassung erfolgt nach einem Jahr zusätzlicher Berufstätigkeit.",
      "C": "Die Zulassung erfolgt, wenn die Zusatz-Weiterbildungszeit abgeleistet ist.",
      "D": "Die Zulassung erfolgt unter Vorbehalt, die Anerkennung wird bei der Prüfung nachgeholt."
    },
    "answer": "A",
    "explanation": "Nach § 12 Abs. 3 WBO wird zur Prüfung in einer Zusatz-Weiterbildung, für die ein Facharzt vorgeschrieben ist, erst nach der Facharztanerkennung zugelassen. Ein Vorbehalt oder eine Wartezeit ist nicht vorgesehen.",
    "id": 187
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Voraussetzung gilt für die Zulassung zu einer Zusatz-Weiterbildungsprüfung, bei der ein Facharzt vorgeschrieben ist?",
    "options": {
      "A": "Die Facharztanerkennung muss vor der Zulassung vorliegen.",
      "B": "Ein Facharztlogbuch genügt, die Anerkennung folgt nach der Prüfung.",
      "C": "Die Facharztprüfung muss spätestens am selben Tag stattfinden.",
      "D": "Die Facharztanerkennung muss mindestens zwei Jahre zurückliegen."
    },
    "answer": "A",
    "explanation": "§ 12 Abs. 3 WBO verlangt die Facharztanerkennung als Zulassungsvoraussetzung für die betreffende Zusatz-Weiterbildung. Eine zusätzliche Wartezeit von zwei Jahren steht nicht in der Regelung.",
    "id": 188
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Arzt hat die Facharztanerkennung und beantragt die Zulassung zu einer Zusatz-Weiterbildung, für die kein Facharzt vorgeschrieben ist. Welche Aussage stimmt?",
    "options": {
      "A": "Die Vorgabe der Facharztanerkennung greift nur bei Zusatz-Weiterbildungen, für die ein Facharzt vorgeschrieben ist.",
      "B": "Jede Zusatz-Weiterbildung setzt eine Zweitfacharztanerkennung voraus.",
      "C": "Zusatz-Weiterbildungen stehen Ärzten ohne Facharztanerkennung offen, Fachärzte sind von ihnen ausgeschlossen und müssen verzichten.",
      "D": "Die Zulassung ist ausgeschlossen, weil ein Facharzt eine Zusatz-Weiterbildung nicht anstreben darf."
    },
    "answer": "A",
    "explanation": "§ 12 Abs. 3 WBO bindet die Zulassung nur dann an die Facharztanerkennung, wenn für die Zusatz-Weiterbildung ein Facharzt vorgeschrieben ist. Eine allgemeine Pflicht oder ein Verbot ergibt sich daraus nicht.",
    "id": 189
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "In welchem Paragraphen der WBO ÄK M-V ist die Zulassung zur Prüfung geregelt?",
    "options": {
      "A": "§ 16",
      "B": "§ 12",
      "C": "§ 8",
      "D": "§ 5"
    },
    "answer": "B",
    "explanation": "Die Zulassung regelt § 12 WBO. § 8 betrifft das Logbuch, § 16 die Wiederholung der Prüfung und § 5 die Befugnis zur Weiterbildung.",
    "id": 190
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Auf welchen Paragraphen verweist die Zulassungsregelung für das Logbuch als Nachweis?",
    "options": {
      "A": "§ 9 Abs. 1",
      "B": "§ 14 Abs. 1",
      "C": "§ 4 Abs. 1",
      "D": "§ 8 Abs. 1"
    },
    "answer": "D",
    "explanation": "Die Zulassung stützt sich auf Zeugnisse und Nachweise einschließlich des Logbuchs nach § 8 Abs. 1. § 9 regelt die Zeugnisse, § 14 die Prüfung und § 4 die Voraussetzungen der Weiterbildung.",
    "id": 191
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Antragsteller reicht Zeugnisse ein, aus denen sich ergibt, dass ein vorgeschriebener Weiterbildungsabschnitt nicht abgeleistet wurde. Was folgt für die Zulassung?",
    "options": {
      "A": "Die Kammer kann nicht zulassen und muss ihre Ablehnung schriftlich begründen.",
      "B": "Die Kammer lässt zu, der Prüfungsausschuss entscheidet über den Abschnitt.",
      "C": "Die Kammer holt eine Erlaubnis des Vorsitzenden der Prüfungskommission ein.",
      "D": "Die Kammer lässt zu, wenn der Antragsteller den Abschnitt in der Prüfung mündlich abdeckt."
    },
    "answer": "A",
    "explanation": "Ohne Beleg der zeitlichen und inhaltlichen Anforderungen darf nicht zugelassen werden. Die Ablehnung braucht nach § 12 Abs. 2 WBO eine schriftliche Begründung.",
    "id": 192
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wer leitet den Prüfungsausschuss?",
    "options": {
      "A": "Der Weiterbildungsbefugte des Prüflings",
      "B": "Der Assistentenvertreter",
      "C": "Ein Mitglied der Prüfungskommission",
      "D": "Ein Vertreter der Aufsichtsbehörde"
    },
    "answer": "C",
    "explanation": "Nach § 13 Abs. 2 WBO leitet ein Mitglied der Prüfungskommission den Ausschuss. Weiterbildungsbefugte des Prüflings, Assistentenvertreter und Aufsichtsbehörde sind dafür nicht vorgesehen, die Gäste haben ohnehin kein Stimmrecht.",
    "id": 193
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Aus wie vielen Ärztinnen und Ärzten besteht ein Prüfungsausschuss mindestens?",
    "options": {
      "A": "Aus mindestens fünf Mitgliedern der Prüfungskommission",
      "B": "Aus dem Vorsitzenden und einem weiteren Arzt",
      "C": "Aus dem Vorsitzenden und mindestens zwei weiteren Ärzten",
      "D": "Aus dem Vorsitzenden und mindestens vier weiteren Ärzten"
    },
    "answer": "C",
    "explanation": "§ 13 Abs. 2 WBO verlangt die Leitung durch ein Mitglied der Prüfungskommission und mindestens zwei weitere Ärzte. Damit besteht der Ausschuss aus mindestens drei Prüfenden.",
    "id": 194
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Qualifikation müssen die weiteren Ärzte im Prüfungsausschuss haben?",
    "options": {
      "A": "Sie müssen eine Fachkunde in Qualitätsmanagement besitzen.",
      "B": "Sie müssen mindestens zehn Jahre Kammermitglied sein.",
      "C": "Sie müssen die Anerkennung für die geprüfte Bezeichnung besitzen.",
      "D": "Sie müssen an einer Universitätsklinik tätig sein und eine Habilitation besitzen."
    },
    "answer": "C",
    "explanation": "Die weiteren Ärzte müssen die Anerkennung der Bezeichnung besitzen, die geprüft wird. Kammermitgliedsdauer, Klinikart oder QM-Fachkunde sind keine Voraussetzung.",
    "id": 195
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Kann ein Prüfungsausschuss auch Naturwissenschaftler umfassen?",
    "options": {
      "A": "Nein, Naturwissenschaftler dürfen als Gäste ohne Stimmrecht teilnehmen.",
      "B": "Ja, wenn der Prüfling sie schriftlich vorschlägt.",
      "C": "Nein, im Ausschuss sitzen Ärzte mit Anerkennung, weitere Berufe sind ausgeschlossen.",
      "D": "Ja, gegebenenfalls gehören ihm auch Naturwissenschaftler an."
    },
    "answer": "D",
    "explanation": "§ 13 WBO sieht vor, dass dem Ausschuss gegebenenfalls Naturwissenschaftler angehören können. Der Prüfling hat kein Vorschlagsrecht.",
    "id": 196
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wie fasst der Prüfungsausschuss seine Beschlüsse?",
    "options": {
      "A": "Einstimmig, sonst gilt die Prüfung als nicht bestanden",
      "B": "Mit einfacher Mehrheit",
      "C": "Mit Zweidrittelmehrheit der anwesenden Mitglieder",
      "D": "Durch Entscheidung des Vorsitzenden nach Anhörung der Mitglieder"
    },
    "answer": "B",
    "explanation": "§ 13 Abs. 5 WBO sieht die einfache Stimmenmehrheit vor. Einstimmigkeit oder eine Zweidrittelmehrheit sind nicht verlangt, und der Vorsitzende gibt nur bei Gleichstand den Ausschlag.",
    "id": 197
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Was gilt bei Stimmengleichheit im Prüfungsausschuss?",
    "options": {
      "A": "Die Aufsichtsbehörde entscheidet.",
      "B": "Die Stimme des Vorsitzenden gibt den Ausschlag.",
      "C": "Die Prüfung gilt als nicht bestanden.",
      "D": "Die Prüfung gilt in diesem Fall zugunsten des Prüflings als bestanden."
    },
    "answer": "B",
    "explanation": "Bei Stimmengleichheit gibt nach § 13 Abs. 5 WBO die Stimme des Vorsitzenden den Ausschlag. Eine pauschale Wertung als bestanden oder nicht bestanden gibt es nicht.",
    "id": 198
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Prüfungsausschuss besteht aus vier stimmberechtigten Mitgliedern. Zwei stimmen für Bestehen, zwei dagegen. Wie lautet das Ergebnis?",
    "options": {
      "A": "Die Prüfung ist zu wiederholen, und zwar am nächsten Tag.",
      "B": "Der Assistentenvertreter gibt den Ausschlag.",
      "C": "Die Prüfung gilt als bestanden, weil keine Mehrheit dagegen entschieden hat.",
      "D": "Der Vorsitzende entscheidet mit seiner Stimme, der Beschluss folgt seinem Votum."
    },
    "answer": "D",
    "explanation": "Bei Stimmengleichheit gibt die Stimme des Vorsitzenden den Ausschlag. Der Assistentenvertreter hat kein Stimmrecht und kann daher nicht entscheiden.",
    "id": 199
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Stellung haben die Mitglieder des Prüfungsausschusses?",
    "options": {
      "A": "Sie sind unabhängig und nicht an Weisungen gebunden.",
      "B": "Sie sind an Weisungen des Weiterbildungsbefugten gebunden.",
      "C": "Sie sind an Vorgaben der Aufsichtsbehörde im Einzelfall gebunden.",
      "D": "Sie sind an Weisungen des Kammervorstands gebunden."
    },
    "answer": "A",
    "explanation": "Nach § 13 WBO sind die Mitglieder unabhängig und weisungsfrei. Das schützt die Objektivität des Fachgesprächs.",
    "id": 200
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wer gehört zur Prüfungskommission nach der WBO ÄK M-V?",
    "options": {
      "A": "Alle Assistentenvertreter des Landes",
      "B": "Alle Prüfungsvorsitzenden",
      "C": "Alle Weiterbildungsbefugten des Kammerbezirks",
      "D": "Alle Mitglieder der Fachkommissionen"
    },
    "answer": "B",
    "explanation": "Die Prüfungskommission besteht nach der Satzung aus allen Prüfungsvorsitzenden (§ 13 Abs. 3 WBO). Aus ihr wird der Ausschussvorsitz gestellt.",
    "id": 201
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Rolle hat ein Assistentenvertreter bei einer Facharztprüfung?",
    "options": {
      "A": "Er stellt die Prüfungsfragen und wertet die Antworten aus.",
      "B": "Er darf an der Prüfung teilnehmen und besitzt ein volles Stimmrecht.",
      "C": "Er darf an der Prüfung teilnehmen, besitzt aber kein Stimmrecht.",
      "D": "Er leitet die Prüfung, wenn der Vorsitzende verhindert ist."
    },
    "answer": "C",
    "explanation": "§ 13 WBO erlaubt die Teilnahme eines Assistentenvertreters ohne Stimmrecht. Er beobachtet das Verfahren, entscheidet aber nicht mit.",
    "id": 202
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Befugnis hat die Aufsichtsbehörde in Bezug auf den Prüfungsausschuss?",
    "options": {
      "A": "Sie kann Beschlüsse des Ausschusses mit einfacher Mehrheit aufheben.",
      "B": "Sie kann ein stimmberechtigtes Mitglied bestimmen, das den Vorsitz übernimmt.",
      "C": "Sie kann ein Mitglied in den Ausschuss entsenden, das kein Stimmrecht hat.",
      "D": "Sie kann die Prüfungsfragen vorab freigeben, ohne anwesend zu sein."
    },
    "answer": "C",
    "explanation": "Die Aufsichtsbehörde darf nach § 13 WBO ein Mitglied entsenden, jedoch ohne Stimmrecht. Eine Mitwirkung an Beschlüssen oder an Fragen ist nicht vorgesehen.",
    "id": 203
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Ausschuss besteht aus einem Vorsitzenden, zwei weiteren anerkannten Ärzten, einem Assistentenvertreter und einem Vertreter der Aufsichtsbehörde. Wie viele Stimmen werden abgegeben?",
    "options": {
      "A": "Vier Stimmen, da der Aufsichtsvertreter stimmberechtigt ist",
      "B": "Drei Stimmen, da Assistentenvertreter und Aufsichtsvertreter nicht stimmberechtigt sind",
      "C": "Fünf Stimmen, da alle Anwesenden einschließlich der Gäste an der Entscheidung teilnehmen dürfen",
      "D": "Zwei Stimmen, da die weiteren Ärzte abstimmen"
    },
    "answer": "B",
    "explanation": "Stimmberechtigt sind der Vorsitzende und die beiden weiteren Ärzte. Assistentenvertreter und Aufsichtsvertreter sind Gäste ohne Stimmrecht.",
    "id": 204
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Aufgabe haben die Fachkommissionen nach § 13a WBO?",
    "options": {
      "A": "Sie entscheiden über die Zulassung des Prüflings im Einzelfall.",
      "B": "Sie erteilen die Befugnis zur Weiterbildung.",
      "C": "Sie beraten den Vorstand und stellen die Fachprüfer.",
      "D": "Sie leiten die Prüfung und fassen den Beschluss."
    },
    "answer": "C",
    "explanation": "Die Fachkommissionen beraten den Vorstand und stellen die Fachprüfer. Zulassung, Prüfung und Befugnis liegen bei anderen Stellen.",
    "id": 205
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Der Kammervorstand teilt dem Prüfungsausschuss vor einer Prüfung mit, die Kandidatin solle bestehen. Wie ist das zu bewerten?",
    "options": {
      "A": "Es ist zulässig, wenn der Vorsitzende der Weisung zustimmt.",
      "B": "Es ist unzulässig, da die Mitglieder unabhängig und weisungsfrei prüfen.",
      "C": "Es ist zulässig, sofern die Weisung schriftlich erfolgt.",
      "D": "Es ist zulässig, da der Vorstand der Kammer den Ausschüssen übergeordnet ist und Weisungen erteilen darf."
    },
    "answer": "B",
    "explanation": "Nach § 13 WBO prüfen die Mitglieder unabhängig und weisungsfrei. Auch eine schriftliche Weisung oder ein Einverständnis des Vorsitzenden ändert das nicht.",
    "id": 206
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Aussage zum Prüfungsausschuss ist FALSCH?",
    "options": {
      "A": "Die weiteren Ärzte brauchen die Anerkennung der geprüften Bezeichnung und gehören dem Ausschuss an.",
      "B": "Die Beschlüsse werden mit einfacher Mehrheit gefasst.",
      "C": "Der Assistentenvertreter darf bei einem Gleichstand die Entscheidung treffen.",
      "D": "Der Vorsitzende gibt bei Stimmengleichheit den Ausschlag."
    },
    "answer": "C",
    "explanation": "Der Assistentenvertreter hat kein Stimmrecht. Bei Stimmengleichheit zählt die Stimme des Vorsitzenden.",
    "id": 207
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Ausschuss zur Prüfung für Neurologie besteht aus einem Vorsitzenden und zwei Beisitzern, die beide die Anerkennung für Innere Medizin haben. Wie ist das zu bewerten?",
    "options": {
      "A": "Die Besetzung ist ausreichend, wenn der Vorsitzende die Neurologie beherrscht.",
      "B": "Die Besetzung ist ausreichend, weil Internisten fachfremde Gebiete mitprüfen dürfen und der Vorsitzende die Neurologie vertritt.",
      "C": "Die Besetzung ist ausreichend, sobald ein Naturwissenschaftler hinzugezogen wird.",
      "D": "Die Besetzung genügt nicht, da zwei weitere Ärzte die Anerkennung der geprüften Bezeichnung haben müssen."
    },
    "answer": "D",
    "explanation": "Nach § 13 Abs. 2 WBO müssen mindestens zwei weitere Ärzte die Anerkennung der geprüften Bezeichnung besitzen. Die Qualifikation des Vorsitzenden oder ein Naturwissenschaftler ersetzt das nicht.",
    "id": 208
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wer ist laut WBO für die Ausstattung des Ausschusses mit Fachprüfern zuständig, bevor er zusammentritt?",
    "options": {
      "A": "Der Prüfling schlägt die Fachprüfer selbst vor.",
      "B": "Der Weiterbildungsbefugte benennt die Fachprüfer.",
      "C": "Die Fachkommissionen stellen die Fachprüfer.",
      "D": "Die Aufsichtsbehörde bestimmt die Fachprüfer."
    },
    "answer": "C",
    "explanation": "§ 13a WBO weist den Fachkommissionen die Stellung der Fachprüfer zu. Der Prüfling und sein Befugter wirken an der Besetzung nicht mit.",
    "id": 209
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "In welchem Paragraphen der WBO ÄK M-V ist der Prüfungsausschuss geregelt?",
    "options": {
      "A": "§ 15",
      "B": "§ 9",
      "C": "§ 18",
      "D": "§ 13"
    },
    "answer": "D",
    "explanation": "Der Prüfungsausschuss ist in § 13 WBO geregelt. § 15 betrifft die Mitteilung des Ergebnisses, § 9 die Zeugnisse und § 18 die Anerkennung aus dem EU- und EWR-Raum.",
    "id": 210
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Was ist über die Prüfung anzufertigen?",
    "options": {
      "A": "Eine Tonaufzeichnung zur Beweissicherung",
      "B": "Ein Bericht der Aufsichtsbehörde",
      "C": "Ein Gutachten des Weiterbildungsbefugten",
      "D": "Eine Niederschrift"
    },
    "answer": "D",
    "explanation": "§ 14 Abs. 8 WBO verlangt eine Niederschrift über die Prüfung. Tonaufnahmen oder Gutachten sind nicht vorgeschrieben.",
    "id": 211
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Dr. Hoffmann erscheint ohne Angabe von Gründen nicht zum Prüfungstermin. Welche Folge sieht die WBO vor?",
    "options": {
      "A": "Die Prüfung wird kostenfrei am nächsten Werktag nachgeholt.",
      "B": "Die Prüfung wird vom Vorsitzenden in Abwesenheit abgenommen.",
      "C": "Die Zulassung bleibt ohne Folgen bestehen.",
      "D": "Die Prüfung gilt als nicht bestanden."
    },
    "answer": "D",
    "explanation": "Bei Fernbleiben ohne ausreichenden Grund gilt die Prüfung nach § 14 Abs. 7 WBO als nicht bestanden. Ein Nachholen am nächsten Tag oder eine Prüfung in Abwesenheit sind nicht vorgesehen.",
    "id": 212
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Prüfling bricht das Fachgespräch nach 20 Minuten ohne Grund ab. Wie ist das Ergebnis?",
    "options": {
      "A": "Die Prüfung gilt als nicht bestanden.",
      "B": "Die Prüfung gilt als bestanden, weil die Bewertung bereits möglich war.",
      "C": "Die Prüfung ruht, bis der Prüfling erneut geladen wird.",
      "D": "Die Prüfung wird am folgenden Tag fortgesetzt."
    },
    "answer": "A",
    "explanation": "Ein Abbruch der Prüfung steht in § 14 Abs. 7 WBO dem Fernbleiben gleich, die Prüfung gilt als nicht bestanden. Nach dem Wortlaut gilt dies bei fehlendem ausreichendem Grund.",
    "id": 213
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Frau Dr. Klein erkrankt am Prüfungstag akut und legt noch am selben Tag ein ärztliches Attest vor. Wie ist das Fernbleiben zu bewerten?",
    "options": {
      "A": "Jedes Fernbleiben führt zum Nichtbestehen, unabhängig vom Grund.",
      "B": "Der Prüfungsausschuss muss in jedem Fall eine mündliche Nachprüfung am Folgetag ansetzen.",
      "C": "Das Fernbleiben führt zum Nichtbestehen, wenn das Attest nach 12 Uhr eingeht.",
      "D": "Ein ausreichender Grund liegt nahe, die Prüfung gilt dann nicht als nicht bestanden."
    },
    "answer": "D",
    "explanation": "Die Folge des Nichtbestehens tritt nur bei Fernbleiben ohne ausreichenden Grund ein (§ 14 Abs. 7). Eine akute Erkrankung mit Attest kann ein solcher Grund sein.",
    "id": 214
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Regelung trifft die WBO zum Nachteilsausgleich?",
    "options": {
      "A": "Teilnehmer mit Behinderung werden von der praktischen Prüfung befreit und erhalten stattdessen ein schriftliches Gutachten.",
      "B": "Die Belange von Teilnehmern mit Behinderung sind bei der Prüfung zu berücksichtigen.",
      "C": "Teilnehmer mit Behinderung legen die Prüfung in schriftlicher Form ab.",
      "D": "Teilnehmer mit Behinderung erhalten die Anerkennung ohne Prüfung."
    },
    "answer": "B",
    "explanation": "§ 14 Abs. 3 WBO verlangt die Berücksichtigung der Belange behinderter Teilnehmer. Das heißt Anpassung der Prüfungsbedingungen, nicht Befreiung oder Verzicht auf die Prüfung.",
    "id": 215
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Eine Prüfungsteilnehmerin mit Hörbehinderung beantragt angepasste Bedingungen im Fachgespräch. Wie ist die Rechtslage?",
    "options": {
      "A": "Der Ausschuss ist bei Schwerbehinderung ab Grad 80 zuständig.",
      "B": "Der Ausschuss hat ihre Belange nach § 14 Abs. 3 WBO zu berücksichtigen.",
      "C": "Der Ausschuss muss die Prüfung durch eine Anerkennung ohne Gespräch ersetzen.",
      "D": "Der Ausschuss darf die Anpassung ablehnen, da die Prüfung mündlich ist."
    },
    "answer": "B",
    "explanation": "Der Nachteilsausgleich ist ausdrücklich geregelt. Er erlaubt Anpassungen, ersetzt die Prüfung aber nicht und knüpft nicht an einen bestimmten Grad der Behinderung an.",
    "id": 216
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "In welchem Absatz von § 14 steht die Pflicht zur Niederschrift?",
    "options": {
      "A": "Abs. 7",
      "B": "Abs. 3",
      "C": "Abs. 2",
      "D": "Abs. 8"
    },
    "answer": "D",
    "explanation": "Die Niederschrift ist in § 14 Abs. 8 geregelt. Abs. 2 betrifft die Dauer, Abs. 3 den Nachteilsausgleich, Abs. 7 das Fernbleiben.",
    "id": 217
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Entscheidungen kann der Prüfungsausschuss bei einer nicht bestandenen Prüfung treffen?",
    "options": {
      "A": "Streichung des Logbuchs, Neubeginn der Weiterbildung oder Aberkennung der Befugnis",
      "B": "Verlängerung der Weiterbildungszeit, zusätzlicher Kompetenzerwerb bis zur Wiederholung oder sonstige Auflagen",
      "C": "Entzug der Approbation, Verlängerung der Probezeit oder Gebührenerhöhung",
      "D": "Wiederholung am selben Tag, Teilanerkennung oder Verweis an die Berufsgerichtsbarkeit mit Prüfungsverbot für ein Jahr"
    },
    "answer": "B",
    "explanation": "§ 14 Abs. 5 WBO nennt Verlängerung der Weiterbildungszeit und/oder zusätzlichen Kompetenzerwerb bis zur Wiederholung und/oder sonstige Auflagen. Approbation oder Berufsgerichtsbarkeit sind davon nicht berührt.",
    "id": 218
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wie lang ist die Verlängerung der Weiterbildungszeit nach nicht bestandener Prüfung mindestens?",
    "options": {
      "A": "Sechs Monate",
      "B": "Ein Monat",
      "C": "Zwölf Monate",
      "D": "Drei Monate"
    },
    "answer": "D",
    "explanation": "Die Verlängerung beträgt nach § 14 Abs. 6 WBO mindestens drei Monate. Die Obergrenze hängt von der Art der Weiterbildung ab.",
    "id": 219
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wie lang darf die Verlängerung der Weiterbildungszeit nach einer nicht bestandenen Facharztprüfung höchstens sein?",
    "options": {
      "A": "Zwei Jahre",
      "B": "Drei Jahre",
      "C": "Sechs Monate",
      "D": "Ein Jahr"
    },
    "answer": "A",
    "explanation": "Für den Facharzt beträgt die Verlängerung höchstens zwei Jahre, für Schwerpunkt und Zusatz-Weiterbildung höchstens ein Jahr (§ 14 Abs. 6 WBO).",
    "id": 220
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wie lang darf die Verlängerung nach einer nicht bestandenen Prüfung in einer Zusatz-Weiterbildung höchstens sein?",
    "options": {
      "A": "Ein Jahr",
      "B": "Achtzehn Monate",
      "C": "Drei Monate",
      "D": "Zwei Jahre"
    },
    "answer": "A",
    "explanation": "Für Schwerpunkt und Zusatz-Weiterbildung gilt eine Höchstgrenze von einem Jahr, für den Facharzt von zwei Jahren. Drei Monate sind die Untergrenze.",
    "id": 221
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Ausschuss verlängert die Weiterbildung eines Facharztkandidaten nach Nichtbestehen um drei Jahre. Wie ist das zu bewerten?",
    "options": {
      "A": "Das ist zulässig, wenn der Prüfling zustimmt.",
      "B": "Das ist zulässig, wenn die Kammer die Verlängerung begründet.",
      "C": "Das ist unzulässig, da die Verlängerung beim Facharzt höchstens zwei Jahre beträgt.",
      "D": "Das ist zulässig, da Verlängerungen bis zu fünf Jahre erlaubt sind."
    },
    "answer": "C",
    "explanation": "§ 14 Abs. 6 WBO setzt beim Facharzt eine Obergrenze von zwei Jahren. Zustimmung oder Begründung überschreiten diese Grenze nicht.",
    "id": 222
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Ausschuss verlängert die Weiterbildung nach Nichtbestehen um zwei Monate. Welche Bewertung trifft zu?",
    "options": {
      "A": "Die Verlängerung ist zulässig, wenn der Prüfling sie wünscht.",
      "B": "Die Verlängerung unterschreitet die Mindestdauer von drei Monaten und ist unzulässig.",
      "C": "Die Verlängerung ist zulässig, weil sie unter der Höchstgrenze von zwei Jahren bleibt und der Ausschuss frei ist.",
      "D": "Die Verlängerung ist zulässig, sobald das Logbuch bestätigt ist."
    },
    "answer": "B",
    "explanation": "Die Verlängerung beträgt mindestens drei Monate. Zwei Monate liegen darunter, unabhängig vom Wunsch des Prüflings oder vom Logbuch.",
    "id": 223
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Prüfungsausschuss verlängert die Zusatz-Weiterbildung einer Kandidatin nach Nichtbestehen um 18 Monate. Wie ist das zu bewerten?",
    "options": {
      "A": "Das ist zulässig, da Zusatz-Weiterbildungen bis zu zwei Jahre verlängert werden dürfen.",
      "B": "Das ist zulässig, weil sechs Monate pro Abschnitt gelten.",
      "C": "Das ist unzulässig, weil bei der Zusatz-Weiterbildung höchstens ein Jahr zulässig ist.",
      "D": "Das ist zulässig, wenn die Kammer zustimmt."
    },
    "answer": "C",
    "explanation": "Die Verlängerung ist bei Schwerpunkt und Zusatz-Weiterbildung auf höchstens ein Jahr begrenzt. Eine Zustimmung der Kammer ändert diese Grenze nicht.",
    "id": 224
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Was kann der Ausschuss statt oder neben einer Verlängerung nach Nichtbestehen verlangen?",
    "options": {
      "A": "Die Rückgabe der Zulassung und einen Neuantrag",
      "B": "Zusätzlichen Kompetenzerwerb bis zur Wiederholung der Prüfung",
      "C": "Die Neuanfertigung des Logbuchs durch einen anderen Befugten im selben Gebiet",
      "D": "Die schriftliche Stellungnahme der Aufsichtsbehörde"
    },
    "answer": "B",
    "explanation": "Nach § 14 Abs. 5 WBO kommt zusätzlicher Kompetenzerwerb bis zur Wiederholung in Betracht, auch neben einer Verlängerung. Die anderen Maßnahmen sind dort nicht genannt.",
    "id": 225
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Maßnahme kann der Ausschuss neben der Verlängerung als sonstige Auflage erteilen?",
    "options": {
      "A": "Ein befristetes Berufsverbot im Gebiet",
      "B": "Eine Auflage zur Weiterbildung in einem bestimmten Bereich, die vor der Wiederholung zu erfüllen ist",
      "C": "Eine Geldbuße zugunsten der Kammer",
      "D": "Die Pflicht, ein Gutachten der Aufsichtsbehörde über die persönliche Eignung einzuholen, bevor wiederholt wird"
    },
    "answer": "B",
    "explanation": "Sonstige Auflagen nach § 14 Abs. 5 WBO betreffen den weiteren Kompetenzerwerb. Berufsverbot und Bußgelder gehören nicht zu den Folgen eines Nichtbestehens.",
    "id": 226
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "In welchen Absätzen von § 14 sind die Folgen des Nichtbestehens geregelt?",
    "options": {
      "A": "Abs. 5 und 6",
      "B": "Abs. 3 und 4",
      "C": "Abs. 7 und 8",
      "D": "Abs. 1 und 2"
    },
    "answer": "A",
    "explanation": "Abs. 5 betrifft die Beschlüsse nach Nichtbestehen, Abs. 6 die Zeiten der Verlängerung. Abs. 1 und 2 betreffen Termin und Dauer, Abs. 7 und 8 Fernbleiben und Niederschrift.",
    "id": 227
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Ausschuss ordnet statt einer Verlängerung einen Kurs und ein Fallseminar als Auflage vor der Wiederholung an. Was gilt?",
    "options": {
      "A": "Das ist unzulässig, weil eine Verlängerung der Weiterbildungszeit erfolgen muss.",
      "B": "Das ist zulässig, wenn der Prüfling in der Prüfung mehr als 50 Prozent erreicht hat und die Kammer schriftlich zustimmt.",
      "C": "Das ist zulässig, da Verlängerung, Kompetenzerwerb und Auflagen einzeln oder zusammen beschlossen werden können.",
      "D": "Das ist unzulässig, weil Kurse von der Kammer angeordnet werden."
    },
    "answer": "C",
    "explanation": "Die WBO verwendet die Formulierung „und/oder“, die Maßnahmen können also einzeln oder kombiniert angeordnet werden. Eine Prozentschwelle kennt die Regelung nicht.",
    "id": 228
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Ausschuss verlängert die Schwerpunkt-Weiterbildung nach Nichtbestehen um sechs Monate. Wie ist das zu bewerten?",
    "options": {
      "A": "Das ist unzulässig, weil die Verlängerung mindestens ein Jahr betragen muss.",
      "B": "Das ist zulässig, da die Verlängerung zwischen drei Monaten und einem Jahr liegt.",
      "C": "Das ist unzulässig, weil beim Schwerpunkt höchstens drei Monate Verlängerung vorgesehen sind.",
      "D": "Das ist unzulässig, weil die Verlängerung bei Fachärzten vorgesehen ist."
    },
    "answer": "B",
    "explanation": "Beim Schwerpunkt beträgt die Verlängerung mindestens drei Monate und höchstens ein Jahr. Sechs Monate liegen im zulässigen Rahmen.",
    "id": 229
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wer teilt der Prüfungsteilnehmerin das Ergebnis der Prüfung mit?",
    "options": {
      "A": "Die Aufsichtsbehörde im Auftrag der Kammer",
      "B": "Der Weiterbildungsbefugte nach Rücksprache",
      "C": "Der Vorsitzende des Prüfungsausschusses",
      "D": "Die Geschäftsführung der Kammer schriftlich nach vier Wochen"
    },
    "answer": "C",
    "explanation": "Nach § 15 WBO teilt der Vorsitzende das Ergebnis mit. Befugte und Aufsichtsbehörde sind daran nicht beteiligt.",
    "id": 230
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wie wird ein Nichtbestehen der Prüfung grundsätzlich begründet?",
    "options": {
      "A": "Durch ein Telefonat der Geschäftsstelle nach einigen Tagen",
      "B": "Durch ein Schreiben des Weiterbildungsbefugten",
      "C": "Durch eine Aushangliste der Kammer",
      "D": "Mündlich durch den Vorsitzenden"
    },
    "answer": "D",
    "explanation": "§ 15 WBO sieht grundsätzlich eine mündliche Begründung durch den Vorsitzenden vor. Zusätzlich folgt bei Nichtbestehen ein schriftlicher Bescheid.",
    "id": 231
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Was erhält eine Ärztin bei bestandener Prüfung?",
    "options": {
      "A": "Ein Zertifikat des Prüfungsausschusses ohne Rechtswirkung",
      "B": "Nur eine mündliche Bestätigung des Vorsitzenden",
      "C": "Die Anerkennungsurkunde",
      "D": "Einen schriftlichen rechtsmittelfähigen Bescheid"
    },
    "answer": "C",
    "explanation": "Bei Bestehen wird die Anerkennungsurkunde erteilt. Der rechtsmittelfähige Bescheid ist dem Nichtbestehen vorbehalten.",
    "id": 232
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche schriftliche Mitteilung erhält ein Prüfling, der die Prüfung nicht bestanden hat?",
    "options": {
      "A": "Ein formloses Schreiben des Vorsitzenden",
      "B": "Eine E-Mail des Weiterbildungsbefugten",
      "C": "Eine Bescheinigung über die Teilnahme ohne Rechtsmittelbelehrung",
      "D": "Einen schriftlichen rechtsmittelfähigen Bescheid"
    },
    "answer": "D",
    "explanation": "§ 15 WBO verlangt bei Nichtbestehen einen schriftlichen, rechtsmittelfähigen Bescheid. Damit kann der Prüfling die Entscheidung angreifen.",
    "id": 233
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Dr. Meier hat die Prüfung nicht bestanden und hält die Bewertung für falsch. Was kann sie tun?",
    "options": {
      "A": "Sie kann eine Wiederholung am selben Tag verlangen.",
      "B": "Sie kann Widerspruch einlegen, über den die Ärztekammer entscheidet.",
      "C": "Sie kann die Aufsichtsbehörde bitten, den Ausschuss neu zu besetzen.",
      "D": "Sie kann beim Vorsitzenden eine formlose Beschwerde einreichen."
    },
    "answer": "B",
    "explanation": "Gegen den rechtsmittelfähigen Bescheid ist Widerspruch möglich, über den die Ärztekammer entscheidet (§ 15 WBO). Eine sofortige Wiederholung ist nicht vorgesehen.",
    "id": 234
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "In welchem Paragraphen steht die Mitteilung des Prüfungsergebnisses?",
    "options": {
      "A": "§ 15",
      "B": "§ 17",
      "C": "§ 14",
      "D": "§ 12"
    },
    "answer": "A",
    "explanation": "Die Mitteilung des Ergebnisses regelt § 15 WBO. § 14 betrifft die Prüfung selbst, § 17 die Rücknahme der Anerkennung und § 12 die Zulassung.",
    "id": 235
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Eine Prüfung ist bestanden. Welche Aussage über das weitere Vorgehen stimmt?",
    "options": {
      "A": "Der Prüfling muss zunächst einen rechtsmittelfähigen Bescheid anfechten.",
      "B": "Der Prüfling muss die Prüfung nach einem Jahr wiederholen.",
      "C": "Der Prüfling wartet drei Monate auf einen Beschluss des Vorstands.",
      "D": "Die Kammer erteilt die Anerkennungsurkunde über die Facharztbezeichnung."
    },
    "answer": "D",
    "explanation": "Bei bestandener Prüfung wird die Anerkennungsurkunde erteilt. Anfechtung, Wartezeit oder Wiederholung betreffen den Bestehensfall nicht.",
    "id": 236
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wann kann die Prüfung frühestens wiederholt werden, wenn keine andere Auflage erteilt wurde?",
    "options": {
      "A": "Frühestens sechs Monate nach der nicht bestandenen Prüfung",
      "B": "Frühestens drei Monate nach der nicht bestandenen Prüfung",
      "C": "Frühestens ein Jahr nach der nicht bestandenen Prüfung",
      "D": "Frühestens einen Monat nach der nicht bestandenen Prüfung"
    },
    "answer": "B",
    "explanation": "§ 16 WBO bestimmt als frühesten Termin drei Monate nach der nicht bestandenen Prüfung. Eine andere Auflage kann den Termin später legen.",
    "id": 237
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Prüfling fällt am 10. Januar durch und erhält keine weitere Auflage. Wann ist die Wiederholung frühestens möglich?",
    "options": {
      "A": "Am 10. Juli",
      "B": "Am 10. Februar",
      "C": "Am 10. Januar des Folgejahres",
      "D": "Am 10. April"
    },
    "answer": "D",
    "explanation": "Drei Monate nach dem 10. Januar ist der 10. April. Die Frist ist ein frühester Termin, keine feste Frist.",
    "id": 238
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Eine Kandidatin möchte nach zwei Monaten die Prüfung wiederholen und beantragt dafür einen Termin. Wie ist das zu bewerten?",
    "options": {
      "A": "Das ist zulässig, wenn der Ausschuss Verlängerung beschlossen hat und der Vorsitzende zustimmt.",
      "B": "Das ist zulässig, wenn der Vorsitzende zustimmt.",
      "C": "Das ist zu früh, da frühestens nach drei Monaten wiederholt werden darf.",
      "D": "Das ist zulässig, weil ein Monat Wartezeit gilt."
    },
    "answer": "C",
    "explanation": "§ 16 WBO setzt den frühesten Wiederholungstermin auf drei Monate nach dem Nichtbestehen. Die Zustimmung des Vorsitzenden ändert das nicht.",
    "id": 239
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Regelungen gelten für die Wiederholung der Prüfung entsprechend?",
    "options": {
      "A": "Die §§ 12 bis 15, also Zulassung, Prüfungsausschuss, Prüfung und Mitteilung",
      "B": "Die §§ 14 und 15 zur Prüfung, die Zulassung entfällt bei Wiederholung",
      "C": "Die §§ 5 bis 8 über die Befugnis",
      "D": "Die §§ 18 bis 20 über Anerkennungen"
    },
    "answer": "A",
    "explanation": "Nach § 16 WBO gelten für die Wiederholung die §§ 12 bis 15 entsprechend. Die Wiederholung durchläuft also erneut Zulassung, Ausschuss, Prüfung und Mitteilung.",
    "id": 240
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Prüfling hat eine Auflage erhalten, vor der Wiederholung sechs Monate in der Weiterbildung zu arbeiten. Wann ist die Wiederholung möglich?",
    "options": {
      "A": "Nach zwölf Monaten, unabhängig von der Auflage",
      "B": "Nach drei Monaten, wenn der Vorsitzende zustimmt",
      "C": "Erst nachdem die Auflage erfüllt ist, auch wenn drei Monate bereits vergangen sind",
      "D": "Sofort nach drei Monaten, die Auflage wird später im Rahmen der Wiederholung erfüllt und nachgewiesen"
    },
    "answer": "C",
    "explanation": "Die Dreimonatsfrist gilt nur, wenn keine andere Auflage erteilt wurde. Eine Auflage kann den Termin hinausschieben.",
    "id": 241
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Auswirkung haben Auflagen einer anderen Landesärztekammer bei der Wiederholung vor der ÄK M-V?",
    "options": {
      "A": "Sie gelten auch vor der ÄK M-V.",
      "B": "Sie gelten bei Zusatz-Weiterbildungen, bei Facharztprüfungen nicht.",
      "C": "Sie werden von der ÄK M-V nicht beachtet.",
      "D": "Sie gelten, wenn der Prüfling zustimmt."
    },
    "answer": "A",
    "explanation": "§ 16 WBO bestimmt, dass Auflagen einer anderen Kammer auch bei der ÄK M-V gelten. Damit wird ein Kammerwechsel zur Umgehung ausgeschlossen.",
    "id": 242
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Ein Arzt hat die Prüfung in einem anderen Bundesland nicht bestanden und eine Auflage von vier Monaten erhalten. Er beantragt die Wiederholung bei der ÄK M-V nach drei Monaten. Was gilt?",
    "options": {
      "A": "Die Auflage der anderen Kammer gilt auch hier, die Wiederholung ist erst nach Erfüllung möglich.",
      "B": "Die Auflage verfällt mit dem Wechsel der Kammer.",
      "C": "Die ÄK M-V ignoriert die Auflage und lässt nach drei Monaten zu, weil Auflagen anderer Kammern keine Bindung entfalten.",
      "D": "Die ÄK M-V prüft ohne neues Zulassungsverfahren."
    },
    "answer": "A",
    "explanation": "Auflagen einer anderen Kammer gelten nach § 16 WBO auch in M-V. Der Wechsel ändert daran nichts.",
    "id": 243
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "In welchem Paragraphen ist die Wiederholung der Prüfung geregelt?",
    "options": {
      "A": "§ 15",
      "B": "§ 16",
      "C": "§ 17",
      "D": "§ 13"
    },
    "answer": "B",
    "explanation": "Die Wiederholung regelt § 16. § 13 betrifft den Ausschuss, § 15 die Mitteilung und § 17 die Rücknahme der Anerkennung.",
    "id": 244
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wann kann die Kammer eine Anerkennung zurücknehmen?",
    "options": {
      "A": "Wenn der Arzt drei Monate nicht berufstätig war",
      "B": "Wenn der Arzt den Wohnsitz in ein anderes Bundesland verlegt und dort tätig wird",
      "C": "Wenn der Prüfungsausschuss sich in der Wertung uneinig war",
      "D": "Wenn die Voraussetzungen für die Anerkennung nicht gegeben waren"
    },
    "answer": "D",
    "explanation": "§ 17 WBO erlaubt die Rücknahme, wenn die Voraussetzungen nicht gegeben waren. Wohnortwechsel oder Pausen sind kein Grund.",
    "id": 245
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Wen hört die Kammer vor der Rücknahme einer Anerkennung an?",
    "options": {
      "A": "Den Assistentenvertreter und die Fachkommission",
      "B": "Nur den Weiterbildungsbefugten",
      "C": "Die Aufsichtsbehörde und den Kammervorstand",
      "D": "Den Prüfungsausschuss und die betroffene Person"
    },
    "answer": "D",
    "explanation": "Vor der Rücknahme sind nach § 17 WBO der Prüfungsausschuss und der Betroffene anzuhören. Befugte oder Gäste sind nicht genannt.",
    "id": 246
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Die Kammer stellt fest, dass eine Anerkennung auf unvollständigen Nachweisen beruhte, und will sie zurücknehmen. Welcher Schritt ist vorab erforderlich?",
    "options": {
      "A": "Die Anhörung von Prüfungsausschuss und Betroffenem",
      "B": "Eine Wiederholung der Prüfung nach drei Monaten vor dem Prüfungsausschuss",
      "C": "Eine Entscheidung der Aufsichtsbehörde",
      "D": "Ein schriftliches Gutachten des Befugten"
    },
    "answer": "A",
    "explanation": "§ 17 WBO verlangt vor der Rücknahme die Anhörung des Prüfungsausschusses und der betroffenen Person. Eine Wiederholung der Prüfung ist hierfür nicht vorgesehen.",
    "id": 247
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Dr. Schulz besteht die Facharztprüfung nicht. Der Vorsitzende teilt ihr das Ergebnis mit und begründet es mündlich. Was muss der Kammer danach noch folgen?",
    "options": {
      "A": "Ein schriftlicher, rechtsmittelfähiger Bescheid über das Nichtbestehen",
      "B": "Eine Anerkennungsurkunde mit Vermerk über das Nichtbestehen",
      "C": "Ein Protokoll der Fachkommission über die Zulassung",
      "D": "Ein Gutachten des Weiterbildungsbefugten über die Prüfungsreife des Prüflings"
    },
    "answer": "A",
    "explanation": "Bei Nichtbestehen wird nach § 15 WBO neben der mündlichen Begründung ein schriftlicher rechtsmittelfähiger Bescheid erteilt. Die Urkunde gibt es nur bei bestandener Prüfung.",
    "id": 248
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Welche Aussage über die Prüfungsladung und die Zulassung trifft zu?",
    "options": {
      "A": "Der Termin liegt in angemessener Frist nach der Zulassung, und die Ladung geht mindestens zwei Wochen vorher zu.",
      "B": "Der Termin liegt nach dem Abschluss der Befugniserteilung, die Ladung folgt am Prüfungstag.",
      "C": "Der Termin wird vom Prüfling gewählt, die Ladung geht zwei Monate vorher zu.",
      "D": "Der Termin liegt innerhalb von vier Wochen nach der Zulassung, die Ladung geht eine Woche vorher zu."
    },
    "answer": "A",
    "explanation": "§ 14 Abs. 1 WBO verlangt einen Termin in angemessener Frist nach der Zulassung und eine Ladung mindestens zwei Wochen vorher. Der Prüfling wählt den Termin nicht selbst.",
    "id": 249
  },
  {
    "domain": "wbo_zulassung_pruefung",
    "question": "Eine Ärztin besteht die Prüfung zum Schwerpunkt nicht. Was gilt für die Dauer der Prüfung bei der späteren Wiederholung?",
    "options": {
      "A": "Die Wiederholung dauert mindestens 30 Minuten, da sie lediglich eine Nachprüfung der früheren Weiterbildungsinhalte ist.",
      "B": "Auch bei der Wiederholung dauert die Prüfung mindestens 60 Minuten, da §§ 12 bis 15 entsprechend gelten.",
      "C": "Die Wiederholung entfällt, wenn der Ausschuss das Logbuch erneut bestätigt.",
      "D": "Die Wiederholung dauert höchstens 20 Minuten pro Weiterbildungsinhalt."
    },
    "answer": "B",
    "explanation": "Für die Wiederholung gelten nach § 16 WBO die §§ 12 bis 15 entsprechend, also auch die Mindestdauer von 60 Minuten für Schwerpunkt und Facharzt.",
    "id": 250
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welchen Rechtsstatus hat die Ärztekammer Mecklenburg-Vorpommern?",
    "options": {
      "A": "Sie ist ein eingetragener Verein, dem Ärzte freiwillig beitreten",
      "B": "Sie ist eine nachgeordnete Behörde des Landesgesundheitsministeriums",
      "C": "Sie ist eine Körperschaft des öffentlichen Rechts mit Selbstverwaltung",
      "D": "Sie ist eine Gesellschaft bürgerlichen Rechts der Krankenhausträger"
    },
    "answer": "C",
    "explanation": "Die Ärztekammern verwalten sich als Körperschaften des öffentlichen Rechts selbst. Sie stehen unter Rechtsaufsicht des Landes, sind aber keine weisungsgebundene Behörde.",
    "id": 251
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Eine Fachärztin zieht von Hamburg nach Rostock und arbeitet dort in einer Klinik. Was gilt für ihre Kammerzugehörigkeit?",
    "options": {
      "A": "Sie bleibt freiwilliges Mitglied der Hamburger Kammer",
      "B": "Sie wird Pflichtmitglied der Ärztekammer des Landes, in dem sie ihren Beruf ausübt",
      "C": "Sie benötigt keine Kammermitgliedschaft, solange sie in einem Angestelltenverhältnis tätig ist und der Klinikträger haftet",
      "D": "Sie kann zwischen den Kammern frei wählen, ohne Bindung an den Ort"
    },
    "answer": "B",
    "explanation": "Die Mitgliedschaft knüpft an die Berufsausübung im Kammerbezirk an. Sie gilt auch für angestellte Ärztinnen und Ärzte.",
    "id": 252
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wer übt die Aufsicht über die Ärztekammer aus?",
    "options": {
      "A": "Die Kassenärztliche Bundesvereinigung im Rahmen der Fachaufsicht",
      "B": "Die zuständige Landesbehörde im Rahmen der Rechtsaufsicht",
      "C": "Der Marburger Bund als Interessenvertretung der Ärzte",
      "D": "Die Bundesärztekammer durch bindende Weisungen"
    },
    "answer": "B",
    "explanation": "Die Aufsicht ist eine Rechtsaufsicht des Landes. Die Bundesärztekammer ist eine Arbeitsgemeinschaft der Kammern und hat keine Weisungsbefugnis gegenüber der Landeskammer.",
    "id": 253
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Was ist die Berufsordnung der Ärztekammer im rechtlichen Sinn?",
    "options": {
      "A": "Eine unverbindliche Empfehlung der Bundesärztekammer an die Mitglieder",
      "B": "Ein Bundesgesetz, das vom Bundestag beschlossen wurde",
      "C": "Eine von der Kammerversammlung beschlossene Satzung, die für Kammermitglieder bindend ist",
      "D": "Eine Dienstanweisung des jeweiligen Klinikträgers, die für alle angestellten Ärzte des Hauses gilt"
    },
    "answer": "C",
    "explanation": "Die Musterberufsordnung ist eine Empfehlung, rechtswirksam wird die Berufsordnung erst als Satzung der jeweiligen Landesärztekammer.",
    "id": 254
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aussage zur Schweigepflicht nach der Berufsordnung trifft zu?",
    "options": {
      "A": "Sie endet mit dem Abschluss der Behandlung",
      "B": "Sie gilt gegenüber Angehörigen, aber nicht gegenüber Behörden",
      "C": "Sie besteht auch nach dem Tod des Patienten fort",
      "D": "Sie bezieht sich auf das Gespräch, aber nicht auf Befunde"
    },
    "answer": "C",
    "explanation": "Die Schweigepflicht umfasst alles, was in der Behandlung anvertraut oder bekannt wird, und endet nicht mit dem Tod. Ausnahmen bestehen bei Einwilligung oder gesetzlicher Offenbarungspflicht.",
    "id": 255
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Ein Arzt wird von der Polizei nach dem Befund eines Patienten gefragt, ein Strafverfahren läuft. Was ist richtig?",
    "options": {
      "A": "Er muss alle Befunde herausgeben, da die Polizei ermittelt",
      "B": "Er darf den Befund weitergeben, wenn der Patient selbst verdächtig ist",
      "C": "Er kann Angaben machen, wenn die Staatsanwaltschaft telefonisch darum bittet und ihre Dienststelle nennt",
      "D": "Er darf nur bei Entbindung durch den Patienten oder bei gesetzlicher Pflicht Angaben machen"
    },
    "answer": "D",
    "explanation": "Ohne Entbindung oder gesetzliche Offenbarungspflicht ist die Weitergabe eine Verletzung der Schweigepflicht. Ein Zeugnisverweigerungsrecht schützt zusätzlich vor Aussagen im Verfahren.",
    "id": 256
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie lange sind ärztliche Behandlungsunterlagen nach Abschluss der Behandlung aufzubewahren, soweit keine Sonderregel gilt?",
    "options": {
      "A": "Zwei Jahre",
      "B": "Fünf Jahre bei Krankenhausbehandlung und ein Jahr in der Praxis",
      "C": "Dreißig Jahre",
      "D": "Zehn Jahre"
    },
    "answer": "D",
    "explanation": "Die Standardfrist beträgt zehn Jahre. Für einzelne Bereiche, etwa Röntgen- oder Strahlenschutzunterlagen, gelten längere Fristen.",
    "id": 257
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Verpflichtung besteht bezüglich der Haftpflichtversicherung nach der Berufsordnung?",
    "options": {
      "A": "Eine Versicherung ist bei Niedergelassenen sinnvoll, aber freiwillig",
      "B": "Ärzte müssen sich ausreichend gegen Haftpflichtansprüche aus ihrer Berufstätigkeit versichern",
      "C": "Die Versicherung entfällt, wenn der Träger haftet",
      "D": "Eine Versicherung ist bei operativen Fächern vorgeschrieben, bei konservativen Fächern liegt sie im eigenen Ermessen"
    },
    "answer": "B",
    "explanation": "Die Berufsordnung verlangt eine ausreichende Absicherung. Auch Angestellte prüfen, ob die Deckung des Arbeitgebers ihre Tätigkeit abdeckt.",
    "id": 258
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aussage zur Werbung für Ärzte ist richtig?",
    "options": {
      "A": "Sachliche, berufsbezogene Information ist erlaubt, anpreisende oder irreführende Werbung nicht",
      "B": "Werbung ist Ärzten untersagt, lediglich das Praxisschild und der Eintrag im Telefonbuch sind zulässig",
      "C": "Werbung ist wie bei Gewerbetreibenden frei gestaltbar",
      "D": "Anzeigen sind in Fachzeitschriften erlaubt, im Internet nicht"
    },
    "answer": "A",
    "explanation": "Das Werberecht hat sich gelockert, die Grenze liegt bei Anpreisung und Irreführung, die das Vertrauen in den Berufsstand beschädigen.",
    "id": 259
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Ein Krankenhausarzt erhält von einem Medizinproduktehersteller Geld für die Zuweisung von Patienten. Wie ist das berufsrechtlich zu bewerten?",
    "options": {
      "A": "Es ist zulässig, wenn der Betrag versteuert wird",
      "B": "Es ist zulässig, wenn der Patient durch die Zuweisung nicht schlechter versorgt wird als zuvor",
      "C": "Es ist zulässig, wenn der Chefarzt zustimmt",
      "D": "Es ist unzulässig, da für die Zuweisung von Patienten kein Entgelt angenommen werden darf"
    },
    "answer": "D",
    "explanation": "Das Verbot der Zuweisung gegen Entgelt schützt die Unabhängigkeit der ärztlichen Entscheidung. Auch Vorteile ohne Gegenleistung sind kritisch zu prüfen.",
    "id": 260
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Was gilt nach der Berufsordnung für die ärztliche Fortbildung?",
    "options": {
      "A": "Ärzte müssen sich fortbilden, soweit es zur Erhaltung ihrer Fachkenntnisse erforderlich ist",
      "B": "Fortbildung ist bei Zusatzbezeichnungen verpflichtend, sonst freiwillig",
      "C": "Fortbildung ist bei Niedergelassenen verpflichtend, bei angestellten Ärzten in Kliniken dagegen nicht",
      "D": "Fortbildung ist einmal nach der Anerkennung zu absolvieren"
    },
    "answer": "A",
    "explanation": "Die Fortbildungspflicht gilt fortlaufend und wird durch Zertifikate nachgewiesen. Vertragsärzte weisen sie zusätzlich gegenüber der Kassenärztlichen Vereinigung nach.",
    "id": 261
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie viele Fortbildungspunkte müssen Vertragsärzte innerhalb von fünf Jahren nachweisen?",
    "options": {
      "A": "100 Punkte",
      "B": "150 Punkte",
      "C": "250 Punkte",
      "D": "500 Punkte"
    },
    "answer": "C",
    "explanation": "Das Sozialgesetzbuch V verlangt von Vertragsärzten den Nachweis von 250 Fortbildungspunkten in fünf Jahren. Bei Nichterfüllung drohen Honorarkürzungen.",
    "id": 262
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aussage zur Fernbehandlung ist nach der ärztlichen Berufsordnung richtig?",
    "options": {
      "A": "Sie ist verboten, solange der Patient nicht mindestens einmal persönlich in der Praxis untersucht wurde",
      "B": "Sie ist im Einzelfall erlaubt, wenn ärztliche Sorgfalt gewahrt und der Patient aufgeklärt wird",
      "C": "Sie ist bei Privatpatienten zulässig, bei Kassenpatienten nicht",
      "D": "Sie ist erlaubt, wenn auf eine Dokumentation verzichtet wird"
    },
    "answer": "B",
    "explanation": "Die Berufsordnung erlaubt Fernbehandlung unter Wahrung des Standards. Aufklärung und Dokumentation gelten auch hier.",
    "id": 263
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Pflicht besteht bei der Dokumentation nach der Berufsordnung?",
    "options": {
      "A": "Es genügt, die Diagnose im Arztbrief zu nennen",
      "B": "Der Arzt muss die für die Behandlung wesentlichen Maßnahmen und Ergebnisse zeitnah aufzeichnen",
      "C": "Dokumentation ist bei Komplikationen nötig, sonst entbehrlich",
      "D": "Dokumentation dient der Abrechnung gegenüber der Kasse und dem Schutz vor Regress"
    },
    "answer": "B",
    "explanation": "Dokumentation ist Gedächtnisstütze, Grundlage der Weiterbehandlung und Rechenschaft. Nachträgliche Änderungen müssen kenntlich bleiben.",
    "id": 264
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Ein Patient möchte Einsicht in seine Krankenakte. Was gilt?",
    "options": {
      "A": "Ihm ist auf Verlangen unverzüglich Einsicht zu gewähren, Ablehnungen sind zu begründen",
      "B": "Die Einsicht ist über einen Rechtsanwalt möglich, direkt jedoch nicht",
      "C": "Die Einsicht wird nach Ablauf der Aufbewahrungsfrist gewährt",
      "D": "Die Einsicht ist bei bestehenden Klageabsichten möglich, ansonsten wird sie nicht gewährt"
    },
    "answer": "A",
    "explanation": "Das Einsichtsrecht ergibt sich aus dem Behandlungsvertragsrecht. Kopien können gegen Erstattung der Kosten verlangt werden.",
    "id": 265
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie ist die Teilnahme am ärztlichen Notfalldienst geregelt?",
    "options": {
      "A": "Die Teilnahme ist freiwillig und wird nicht vergütet",
      "B": "Die Teilnahme gilt für Krankenhausärzte im Bereitschaftsdienst, niedergelassene Ärzte sind davon befreit",
      "C": "Niedergelassene Ärzte sind zur Teilnahme verpflichtet, soweit keine Befreiung vorliegt",
      "D": "Die Teilnahme gilt für Allgemeinärzte, Fachärzte sind befreit"
    },
    "answer": "C",
    "explanation": "Der Notfalldienst wird von den Kassenärztlichen Vereinigungen organisiert. Befreiung ist etwa bei schwerer Krankheit oder besonderer Belastung möglich.",
    "id": 266
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Funktion hat die Berufsgerichtsbarkeit der Heilberufe?",
    "options": {
      "A": "Sie entscheidet über Schadensersatzansprüche von Patienten gegen Ärzte",
      "B": "Sie erteilt die Approbation nach dem Studium",
      "C": "Sie verhandelt Strafsachen von Heilberuflern",
      "D": "Sie ahndet Verstöße gegen Berufspflichten mit berufsrechtlichen Maßnahmen"
    },
    "answer": "D",
    "explanation": "Berufsrechtliche Sanktionen reichen von Warnung bis zur Feststellung der Berufsunwürdigkeit. Schadensersatz wird vor Zivilgerichten verhandelt.",
    "id": 267
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Ein Kammermitglied verstößt wiederholt gegen die Berufsordnung. Wer kann zunächst eine Rüge aussprechen?",
    "options": {
      "A": "Der Landrat des Wohnortes",
      "B": "Der Vorstand der Ärztekammer im Rahmen der Berufsaufsicht",
      "C": "Der Chefarzt des Mitglieds im Rahmen der Dienstaufsicht",
      "D": "Die Krankenkasse des Patienten"
    },
    "answer": "B",
    "explanation": "Die Kammer überwacht die Berufspflichten. Bei Verstößen sind Belehrung, Rüge und Anrufung des Berufsgerichts möglich.",
    "id": 268
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aufgabe hat die Gutachterkommission der Ärztekammer bei Behandlungsfehlern?",
    "options": {
      "A": "Sie spricht verbindliche Schmerzensgelder zu",
      "B": "Sie verhandelt Haftungsfälle mit den Versicherungen und setzt die Entschädigung verbindlich fest",
      "C": "Sie führt Strafverfahren gegen Ärzte",
      "D": "Sie bietet ein außergerichtliches Begutachtungsverfahren bei vermuteten Behandlungsfehlern an"
    },
    "answer": "D",
    "explanation": "Die Gutachterkommission begutachtet, ob ein Fehler vorlag. Ihr Ergebnis ist nicht bindend. Voraussetzung ist die Zustimmung beider Seiten.",
    "id": 269
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aussage zu ärztlichen Gutachten ist richtig?",
    "options": {
      "A": "Gutachten dürfen im Sinne des Auftraggebers formuliert werden",
      "B": "Gutachten benötigen keine Dokumentation der Untersuchung",
      "C": "Gutachten sind nach bestem Wissen, unparteiisch und sorgfältig zu erstatten",
      "D": "Gutachten dürfen ohne Untersuchung erstellt werden, wenn der Auftraggeber zahlt"
    },
    "answer": "C",
    "explanation": "Die Berufsordnung verlangt Objektivität. Ein Gutachten ohne Untersuchung muss auf diese Grundlage ausdrücklich hinweisen.",
    "id": 270
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Darf ein Arzt eine Behandlung ablehnen?",
    "options": {
      "A": "Nein, Ärzte unterliegen einem Kontrahierungszwang gegenüber allen Patienten ihres Einzugsgebiets",
      "B": "Ja, auch bei einem lebensbedrohlichen Notfall",
      "C": "Nein, außer bei Privatpatienten",
      "D": "Ja, wenn kein Notfall vorliegt und kein besonderer Versorgungsauftrag besteht"
    },
    "answer": "D",
    "explanation": "Die Behandlungsfreiheit gilt außerhalb von Notfällen und besonderen Versorgungsaufträgen. Die Hilfeleistungspflicht im Notfall bleibt bestehen.",
    "id": 271
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie sind Delegation und Substitution ärztlicher Leistungen zu unterscheiden?",
    "options": {
      "A": "Beide Begriffe bedeuten dasselbe",
      "B": "Bei Delegation bleibt der Arzt verantwortlich und überwacht, bei Substitution wird selbstständig gehandelt",
      "C": "Bei Delegation wird die Haftung auf das Pflegepersonal übertragen, der Arzt bleibt Ansprechpartner für Rückfragen",
      "D": "Bei Substitution trägt der Arzt weiterhin die volle Verantwortung"
    },
    "answer": "B",
    "explanation": "Höchstpersönliche Leistungen wie Diagnosestellung und Indikation sind nicht delegierbar. Die Delegation setzt Qualifikation, Anordnung und Kontrolle voraus.",
    "id": 272
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Folge hat der Verlust der Approbation für die Berufsausübung und die Kammermitgliedschaft?",
    "options": {
      "A": "Die Mitgliedschaft bleibt mit allen Rechten bestehen",
      "B": "Die Berufsausübung ist mit Zustimmung der Kammer unter Aufsicht eines anderen Arztes weiter möglich",
      "C": "Die Mitgliedschaft wechselt in eine andere Kammer",
      "D": "Die Berufsausübung ist nicht mehr zulässig, die Mitgliedschaft endet mit dem Berufsende"
    },
    "answer": "D",
    "explanation": "Ohne Approbation darf der ärztliche Beruf nicht ausgeübt werden. Die Approbationsbehörde und die Kammer sind getrennte Stellen.",
    "id": 273
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wer erteilt in Mecklenburg-Vorpommern die Approbation als Arzt?",
    "options": {
      "A": "Die zuständige Landesbehörde, nicht die Ärztekammer",
      "B": "Die Kammer nach bestandener ärztlicher Prüfung",
      "C": "Die Kassenärztliche Vereinigung",
      "D": "Das Universitätsklinikum"
    },
    "answer": "A",
    "explanation": "Die Approbation ist ein staatlicher Akt. Die Kammer ist für Weiterbildung, Berufsrecht und Fortbildung zuständig.",
    "id": 274
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aussage zum Verhältnis von Ärztekammer und Kassenärztlicher Vereinigung ist richtig?",
    "options": {
      "A": "Beide sind identisch und haben dieselben Aufgaben",
      "B": "Die Kammer verteilt das Honorar der Vertragsärzte und schließt Verträge mit den Krankenkassen",
      "C": "Die Kammer regelt Berufsrecht und Weiterbildung, die KV die vertragsärztliche Versorgung",
      "D": "Die Kassenärztliche Vereinigung erteilt Facharztanerkennungen"
    },
    "answer": "C",
    "explanation": "Berufsrechtliche Aufgaben und Honorarverteilung liegen in unterschiedlichen Körperschaften. Die Mitgliedschaft in beiden kann nebeneinander bestehen.",
    "id": 275
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie wird ein Verstoß gegen die ärztliche Schweigepflicht strafrechtlich bewertet?",
    "options": {
      "A": "Er ist eine Ordnungswidrigkeit mit Bußgeld",
      "B": "Er bleibt straffrei, wenn der Patient nicht widerspricht",
      "C": "Er kann nach dem Strafgesetzbuch auf Antrag verfolgt werden",
      "D": "Er wird berufsrechtlich geahndet, strafrechtlich jedoch nicht"
    },
    "answer": "C",
    "explanation": "Die Verletzung von Privatgeheimnissen ist strafbar. Berufs- und Strafrecht laufen nebeneinander.",
    "id": 276
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Ein Arzt erhält ein Geschenk eines Pharmaunternehmens im Wert von 400 Euro. Was gilt?",
    "options": {
      "A": "Geschenke bis 500 Euro sind unproblematisch, weil für kleine Zuwendungen ein Freibetrag gilt",
      "B": "Vorteile, die die ärztliche Unabhängigkeit gefährden können, dürfen nicht angenommen werden",
      "C": "Ein Geschenk ist erlaubt, wenn es versteuert wird",
      "D": "Ein Geschenk ist erlaubt, wenn der Chefarzt es nicht bemerkt"
    },
    "answer": "B",
    "explanation": "Die Unabhängigkeit bei Therapieentscheidungen steht im Vordergrund. Ein fester Wertbetrag als Freibetrag existiert nicht.",
    "id": 277
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Was muss ein Arzt beim Führen einer Zusatzbezeichnung beachten?",
    "options": {
      "A": "Er darf sie nur führen, wenn die Anerkennung der Kammer vorliegt",
      "B": "Er darf sie nach Abschluss eines Kurses führen",
      "C": "Er darf sie auf Werbeflächen, aber nicht auf dem Praxisschild führen",
      "D": "Er darf sie nach Absprache mit Kollegen führen"
    },
    "answer": "A",
    "explanation": "Die Weiterbildungsordnung bindet das Führen von Bezeichnungen an die Anerkennung. Falsche Titel sind berufswidrig und wettbewerbswidrig.",
    "id": 278
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie verhält sich ein Arzt kollegial, wenn er bei einem Kollegen einen Behandlungsfehler vermutet?",
    "options": {
      "A": "Er informiert sofort die Presse",
      "B": "Er schweigt und dokumentiert nichts",
      "C": "Er spricht den Kollegen sachlich an und kritisiert ihn nicht vor dem Patienten",
      "D": "Er teilt dem Patienten mit, dass der Kollege einen Fehler gemacht hat und die Akte prüfen sollte"
    },
    "answer": "C",
    "explanation": "Kollegiales Verhalten schließt Sachlichkeit ein. Patienten haben Anspruch auf wahrheitsgemäße Information über Befunde, ohne herabsetzende Bewertung.",
    "id": 279
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Bedeutung haben Anzeigepflichten gegenüber der Ärztekammer, etwa bei Praxiseröffnung?",
    "options": {
      "A": "Sie dienen der Berufsaufsicht und der Prüfung berufsrechtlicher Voraussetzungen",
      "B": "Sie sind freiwillig und dienen der Statistik",
      "C": "Sie betreffen Krankenhäuser, nicht Praxen",
      "D": "Sie ersetzen die Zulassung der Kassenärztlichen Vereinigung für die vertragsärztliche Tätigkeit"
    },
    "answer": "A",
    "explanation": "Die Anzeige von Niederlassung und Änderungen gehört zu den Pflichten der Kammermitglieder. Die Zulassung zur vertragsärztlichen Versorgung ist ein eigenes Verfahren.",
    "id": 280
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aussage zur Kammerversammlung ist richtig?",
    "options": {
      "A": "Sie ist das oberste Organ der Selbstverwaltung und wird von den Mitgliedern gewählt",
      "B": "Sie ist ein Beratungsgremium ohne Beschlusskompetenz für die Kammerangelegenheiten",
      "C": "Sie wird vom Gesundheitsministerium ernannt",
      "D": "Sie besteht aus Vertretern der Krankenkassen"
    },
    "answer": "A",
    "explanation": "Die Kammerversammlung beschließt Satzungen wie Berufsordnung, Weiterbildungsordnung und Beitragsordnung.",
    "id": 281
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wofür wird der Kammerbeitrag verwendet?",
    "options": {
      "A": "Zur Auszahlung der Honorare an Vertragsärzte",
      "B": "Zur Finanzierung der Krankenhäuser des Landes und der Ausbildungsstätten",
      "C": "Zur Finanzierung der Kammeraufgaben nach der Beitragsordnung",
      "D": "Zur Zahlung der Haftpflichtprämien der Mitglieder"
    },
    "answer": "C",
    "explanation": "Die Mitglieder finanzieren die Selbstverwaltung selbst. Der Beitrag richtet sich nach den Einkünften aus ärztlicher Tätigkeit.",
    "id": 282
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie ist die ärztliche Beteiligung an der Qualitätssicherung berufsrechtlich geregelt?",
    "options": {
      "A": "Ärzte sind verpflichtet, an Qualitätssicherungsmaßnahmen teilzunehmen",
      "B": "Die Teilnahme ist freiwillig und wird belohnt",
      "C": "Die Teilnahme betrifft Klinikleitungen, nicht Niedergelassene",
      "D": "Die Teilnahme entfällt bei Zusatzbezeichnungen"
    },
    "answer": "A",
    "explanation": "Qualitätssicherung ist Bestandteil der Berufspflichten und hängt mit Fortbildung und Dokumentation zusammen.",
    "id": 283
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Ein Arzt arbeitet in einer Gemeinschaftspraxis. Wer ist für den Schutz der Patientendaten verantwortlich?",
    "options": {
      "A": "Der Praxisinhaber trägt die Verantwortung für die Mitarbeiter, die übrigen Ärzte sind davon entbunden",
      "B": "Jeder Arzt wahrt die Schweigepflicht, die Praxis muss organisatorisch Vorsorge treffen",
      "C": "Das Praxispersonal trägt die Verantwortung für die Akten",
      "D": "Der Datenschutzbeauftragte trägt die Verantwortung für alle Fragen"
    },
    "answer": "B",
    "explanation": "Alle in der Praxis Tätigen sind verpflichtet. Die Praxisleitung sorgt für technische und organisatorische Maßnahmen und für die Verpflichtung der Mitarbeiter.",
    "id": 284
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wann ist eine Offenbarung ärztlicher Geheimnisse ohne Einwilligung gerechtfertigt?",
    "options": {
      "A": "Wenn Verwandte ungeduldig nachfragen",
      "B": "Wenn ein Journalist ein öffentliches Interesse an der Behandlung des Patienten geltend macht",
      "C": "Wenn der Arbeitgeber des Patienten Auskunft verlangt",
      "D": "Bei gesetzlicher Meldepflicht oder bei rechtfertigendem Notstand zur Abwehr einer Gefahr"
    },
    "answer": "D",
    "explanation": "Offenbarungsbefugnisse sind eng. Beispiele sind Meldungen nach dem Infektionsschutzgesetz oder eine konkrete Gefährdung Dritter.",
    "id": 285
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Was gilt für ärztliche Forschung am Menschen berufsrechtlich?",
    "options": {
      "A": "Eine Ethikkommission wird bei Arzneimitteln benötigt, sonst nicht",
      "B": "Vor Beginn ist eine Beratung durch eine Ethikkommission erforderlich",
      "C": "Eine Beratung ist freiwillig",
      "D": "Eine Beratung erfolgt nach der Veröffentlichung"
    },
    "answer": "B",
    "explanation": "Die Berufsordnung verlangt die Beratung bei biomedizinischer Forschung am Menschen. Dies dient dem Schutz der Probanden.",
    "id": 286
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Wie ist die Hilfe bei einem Notfallpatienten ohne Versicherungsschutz geregelt?",
    "options": {
      "A": "Hilfe wird nach Klärung der Kostenübernahme geleistet",
      "B": "Hilfe wird gegen Vorkasse geleistet",
      "C": "Hilfe ist Ärzten in Kliniken gestattet, in Praxen nicht",
      "D": "Notfallhilfe ist unabhängig vom Versicherungsstatus zu leisten"
    },
    "answer": "D",
    "explanation": "Die Pflicht zur Hilfeleistung im Notfall ist berufs- und strafrechtlich verankert. Die Kostenklärung erfolgt anschließend.",
    "id": 287
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Was bedeutet das Prinzip der Selbstverwaltung für die Weiterbildungsordnung?",
    "options": {
      "A": "Die Ärztekammer erlässt die Weiterbildungsordnung als Satzung für ihre Mitglieder",
      "B": "Der Bundestag legt die Inhalte der Weiterbildung für alle Fachgebiete im Einzelnen fest",
      "C": "Die Krankenhäuser bestimmen die Inhalte frei",
      "D": "Die Universitäten erlassen sie ohne Genehmigung"
    },
    "answer": "A",
    "explanation": "Die Weiterbildungsordnung entsteht durch Beschluss der Kammerversammlung und bedarf der Genehmigung der Aufsichtsbehörde.",
    "id": 288
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Pflicht hat ein Arzt, der seine Praxis aufgibt, hinsichtlich der Unterlagen?",
    "options": {
      "A": "Die Unterlagen können nach Aufgabe der Praxis vernichtet werden, wenn der Patient zustimmt",
      "B": "Die Unterlagen gehen an die Ärztekammer",
      "C": "Die Unterlagen werden den Krankenkassen übergeben",
      "D": "Er muss die Aufbewahrung und Zugänglichkeit der Patientenunterlagen sicherstellen"
    },
    "answer": "D",
    "explanation": "Die Aufbewahrungsfrist gilt auch bei Praxisaufgabe. Übergabe an Nachfolger oder Verwahrung muss Datenschutz und Schweigepflicht wahren.",
    "id": 289
  },
  {
    "domain": "heilberufsgesetz_berufsordnung",
    "question": "Welche Aussage zu Kooperationen zwischen Ärzten und Dritten ist berufsrechtlich richtig?",
    "options": {
      "A": "Sie sind zulässig, wenn ärztliche Unabhängigkeit und freie Arztwahl gewahrt bleiben",
      "B": "Kooperationen sind untersagt, wenn sie über die Praxis hinausgehen",
      "C": "Kooperationen dürfen den Zuweisungsfluss steuern",
      "D": "Kooperationen sind mit Kliniken erlaubt, mit gewerblichen Unternehmen sind sie nicht erlaubt"
    },
    "answer": "A",
    "explanation": "Das Berufsrecht erlaubt verschiedene Formen der Zusammenarbeit. Entscheidend sind Unabhängigkeit, Transparenz und das Verbot unzulässiger Zuwendungen.",
    "id": 290
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient soll vor einer elektiven Operation aufgeklärt werden. Welche Form der Aufklärung entspricht § 630e BGB?",
    "options": {
      "A": "Eine erfahrene Pflegekraft erklärt Ablauf und Risiken am OP-Tag, der Arzt zeichnet den Bogen anschließend gegen",
      "B": "Ein Gespräch durch den Behandelnden oder eine Person mit entsprechender Ausbildung, ergänzt durch Unterlagen in Textform",
      "C": "Ein Informationsvideo im Wartebereich genügt, wenn der Patient den Erhalt der Informationen schriftlich bestätigt",
      "D": "Ein Aufklärungsbogen, den der Patient liest und unterschreibt, ersetzt bei Routineeingriffen das persönliche Gespräch"
    },
    "answer": "B",
    "explanation": "Die Aufklärung muss mündlich erfolgen, und zwar durch den Behandelnden oder eine Person mit der nötigen Ausbildung. Unterlagen in Textform dürfen das Gespräch ergänzen, ersetzen es aber nicht. Ein bloßer Bogen, eine Pflegekraft ohne Befähigung oder ein Video erfüllen die Anforderung nicht.",
    "id": 291
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Patientin erhält den Aufklärungsbogen für eine elektive Hüftoperation erstmals am OP-Morgen im Vorbereitungsraum. Wie ist das zu bewerten?",
    "options": {
      "A": "Zu spät, weil die Patientin unter Zeitdruck nicht mehr in Ruhe über die Einwilligung entscheiden konnte",
      "B": "Rechtzeitig, weil die Unterschrift vor dem ersten Hautschnitt vorliegt und damit die Einwilligung wirksam zustande kommt",
      "C": "Rechtzeitig, sofern die Patientin am OP-Morgen keine Rückfragen stellt und den Bogen sorgfältig ausgefüllt hat",
      "D": "Unproblematisch, wenn die Operation später beginnt als geplant und der Operateur noch kurz zusätzlich erklärt"
    },
    "answer": "A",
    "explanation": "Nach § 630e BGB muss die Aufklärung so rechtzeitig erfolgen, dass der Patient seine Entscheidung wohlüberlegt treffen kann. Bei einem planbaren größeren Eingriff ist eine Aufklärung unmittelbar vor der Operation in der Regel zu spät. Die bloße Unterschrift vor dem Schnitt heilt diesen Mangel nicht.",
    "id": 292
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Bei einer Leistenhernien-Operation tritt in etwa einem von tausend Fällen eine bleibende Nervenschädigung auf. Muss darüber aufgeklärt werden?",
    "options": {
      "A": "Nein, Nervenschäden werden erst erwähnt, wenn der Patient danach fragt, damit er nicht unnötig beunruhigt wird",
      "B": "Nein, ein Risiko unter einem Prozent gehört bei Routineeingriffen nicht zum erforderlichen Umfang der Aufklärung",
      "C": "Ja, denn auch seltene Risiken gehören dazu, wenn sie eingriffstypisch sind und die Lebensführung schwer belasten",
      "D": "Ja, aber im Aufklärungsbogen schriftlich festgehalten, ein mündlicher Hinweis zu seltenen Risiken ist nicht wirksam"
    },
    "answer": "C",
    "explanation": "Entscheidend ist nicht die Häufigkeit, sondern ob das Risiko für den Eingriff typisch ist und die Lebensführung des Patienten schwer treffen würde. Dann gehört es auch bei geringer Wahrscheinlichkeit in die Aufklärung. Eine Pflicht zur schriftlichen Form allein besteht nicht.",
    "id": 293
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Für eine Kniearthrose kommen konservative Therapie und Gelenkersatz in Betracht, beides mit unterschiedlichen Risiken und Chancen. Was verlangt die Aufklärung?",
    "options": {
      "A": "Sie beschränkt sich auf das empfohlene Verfahren, weil die Wahl der Methode in die ärztliche Therapiefreiheit fällt",
      "B": "Sie nennt die Alternative erst dann, wenn die Krankenkasse die Kosten der anderen Methode ausdrücklich übernimmt",
      "C": "Sie erwähnt die Alternative im Entlassbrief, damit die Entscheidung vor dem Eingriff nicht unnötig verzögert wird",
      "D": "Sie muss die Alternativen darstellen, wenn mehrere medizinisch gleichermaßen indizierte Methoden bestehen"
    },
    "answer": "D",
    "explanation": "Gibt es mehrere medizinisch indizierte und übliche Methoden mit wesentlich unterschiedlichen Belastungen, Risiken oder Erfolgschancen, so ist der Patient darüber aufzuklären. Die Methodenfreiheit entbindet nicht von dieser Pflicht. Kosten und Zeitpunkt des Entlassbriefs sind dafür ohne Bedeutung.",
    "id": 294
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein gut informierter Patient erklärt vor einer Koloskopie, er wolle keine Einzelheiten hören. Wie geht der Arzt vor?",
    "options": {
      "A": "Er bricht die Untersuchung ab, weil ohne ausführliche Aufklärung keine wirksame Einwilligung entstehen kann",
      "B": "Er lässt einen Angehörigen unterschreiben, der anstelle des Patienten über alle Risiken informiert wird",
      "C": "Er nimmt den Verzicht ernst, dokumentiert ihn und weist auf spätere Nachfragemöglichkeiten hin",
      "D": "Er klärt trotzdem umfassend auf, da ein Verzicht auf Information vor einem Eingriff rechtlich ohne Bedeutung bleibt"
    },
    "answer": "C",
    "explanation": "Der Patient kann ausdrücklich und eindeutig auf die Aufklärung verzichten, der Verzicht ist zu dokumentieren. Ein Verzicht ist also nicht bedeutungslos, und Angehörige können die Entscheidung eines einwilligungsfähigen Patienten nicht ersetzen. Ein Abbruch ist daher nicht nötig.",
    "id": 295
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein bewusstloser Patient ohne Ausweis und Angehörige wird mit akutem Abdomen eingeliefert, eine Notoperation ist unaufschiebbar. Worauf stützt sich die Behandlung?",
    "options": {
      "A": "Auf den mutmaßlichen Willen des Patienten, wenn eine rechtzeitige Einwilligung nicht eingeholt werden kann",
      "B": "Auf die Zustimmung der Aufnahmeverwaltung, die bei einem fehlenden Patientenwillen als gesetzlicher Vertreter des Patienten gilt",
      "C": "Auf die Entscheidung des Krankenhausträgers, die den fehlenden Patientenwillen bei Notfällen ersetzen darf",
      "D": "Auf eine vorherige Genehmigung des Betreuungsgerichts, die vor einer Notoperation ohne Einwilligung eingeholt werden muss"
    },
    "answer": "A",
    "explanation": "Ist eine Maßnahme unaufschiebbar und der Patient nicht einwilligungsfähig, wird sie nach § 630d BGB im Sinne seines mutmaßlichen Willens durchgeführt. Aufnahmeverwaltung und Träger haben keine Vertretungsbefugnis, und auf eine Gerichtsentscheidung darf in der Notlage nicht gewartet werden.",
    "id": 296
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Welche Pflicht trifft den Behandelnden nach § 630e BGB im Zusammenhang mit unterschriebenen Unterlagen?",
    "options": {
      "A": "Er muss die Bögen nach Ablauf eines Jahres vernichten, damit keine überflüssigen Altdaten gespeichert bleiben",
      "B": "Er muss die unterschriebenen Bögen im Archiv verwahren und gibt Kopien erst auf richterliche Anordnung heraus",
      "C": "Er muss dem Patienten eine Zusammenfassung des Gesprächs per Post senden, Kopien der Bögen sind nicht vorgesehen",
      "D": "Er muss dem Patienten Abschriften der von ihm unterzeichneten Aufklärungs- und Einwilligungsunterlagen aushändigen"
    },
    "answer": "D",
    "explanation": "Der Patient hat Anspruch auf Abschriften der von ihm unterzeichneten Aufklärungs- und Einwilligungsunterlagen. Eine Herausgabe nur nach richterlicher Anordnung oder eine frühe Vernichtung widerspricht der Dokumentations- und Aufbewahrungspflicht.",
    "id": 297
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "In der Akte wird ein falscher Laborwert nachträglich überschrieben, der alte Wert ist nicht mehr lesbar. Welche Regel nach § 630f BGB wurde verletzt?",
    "options": {
      "A": "Fehlerhafte Einträge müssen binnen 24 Stunden gelöscht werden, damit die Akte keine falschen Angaben enthält",
      "B": "Änderungen sind erlaubt, wenn der ursprüngliche Inhalt erkennbar bleibt und der Zeitpunkt feststellbar ist",
      "C": "Korrekturen dürfen vom Chefarzt oder Praxisinhaber vorgenommen werden, nicht vom Behandelnden selbst",
      "D": "Die Akte darf nach Abschluss der Behandlung nicht mehr verändert, ergänzt oder berichtigt werden"
    },
    "answer": "B",
    "explanation": "Berichtigungen und Änderungen der Patientenakte sind erlaubt, wenn der ursprüngliche Inhalt erkennbar bleibt und sich feststellen lässt, wann sie erfolgten. Überschreiben ohne Lesbarkeit des alten Werts verletzt dies. Ein völliges Änderungsverbot oder eine Löschpflicht sieht das Gesetz nicht vor.",
    "id": 298
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Wie lange sind Patientenakten nach § 630f BGB grundsätzlich aufzubewahren, sofern keine andere Frist gilt?",
    "options": {
      "A": "Drei Jahre nach dem letzten Arztkontakt, entsprechend der regelmäßigen Verjährungsfrist für Ansprüche des Patienten",
      "B": "Dreißig Jahre nach Abschluss der Behandlung, entsprechend der Höchstfrist für Schadensersatzansprüche",
      "C": "Fünf Jahre nach Abschluss der Behandlung, entsprechend den steuerlichen Aufbewahrungsfristen für Praxisunterlagen",
      "D": "Zehn Jahre nach Abschluss der Behandlung"
    },
    "answer": "D",
    "explanation": "Die Patientenakte ist nach dem Gesetz zehn Jahre nach Abschluss der Behandlung aufzubewahren, soweit nicht andere Vorschriften längere Fristen vorsehen. Die Verjährungs- und Steuerfristen sind dafür nicht maßgeblich.",
    "id": 299
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient klagt wegen einer Komplikation nach einer Injektion. In der Akte fehlt jeder Eintrag zur Händedesinfektion und zur Aufklärung über das Risiko. Welche Folge hat das vor Gericht?",
    "options": {
      "A": "Die Maßnahme gilt als nicht durchgeführt, und der Behandelnde muss die Aufklärung nachweisen",
      "B": "Die fehlende Dokumentation bleibt ohne Folgen, wenn der Arzt glaubhaft versichert, regelrecht gehandelt zu haben",
      "C": "Der Patient muss belegen, dass die Maßnahme unterblieben ist, denn die Beweislast liegt bei Klagen beim Kläger",
      "D": "Das Gericht weist die Klage ab, weil Dokumentationslücken bei ambulanten Eingriffen nicht sanktioniert werden"
    },
    "answer": "A",
    "explanation": "Eine aufzeichnungspflichtige, aber nicht dokumentierte wesentliche Maßnahme wird nach § 630h BGB als nicht getroffen vermutet. Zudem trägt der Behandelnde die Beweislast für eine ordnungsgemäße Aufklärung. Eine bloße Versicherung genügt nicht.",
    "id": 300
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Patientin verlangt Einsicht in ihre vollständige Akte und Kopien. Was gilt nach § 630g BGB?",
    "options": {
      "A": "Die Einsicht beschränkt sich auf den Arztbrief, während Befunde und Pflegedokumentation verschlossen bleiben",
      "B": "Die Einsicht ist erst nach Ablauf von vier Wochen zu gewähren, Kopien sind danach für die Patientin kostenlos",
      "C": "Die Einsicht ist unverzüglich zu gewähren, Abschriften gibt es gegen Erstattung der Kosten",
      "D": "Die Einsicht ist zu verweigern, weil die Akte Eigentum des Arztes ist und Dritten nicht offensteht"
    },
    "answer": "C",
    "explanation": "Der Patient hat auf Verlangen unverzüglich Einsicht in die vollständige Akte, Abschriften sind gegen Kostenerstattung herauszugeben. Nur erhebliche therapeutische Gründe oder Rechte Dritter können die Einsicht begrenzen. Eine pauschale Verweigerung oder Beschränkung ist nicht zulässig.",
    "id": 301
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Der Sohn einer verstorbenen Patientin verlangt Einsicht in die Akte, um Ansprüche aus dem Nachlass zu prüfen. Wie entscheidet der Arzt?",
    "options": {
      "A": "Er gibt die Akte ohne Prüfung heraus, weil Angehörige mit dem Tod die Rechte der Verstorbenen übernehmen",
      "B": "Er gewährt Einsicht, soweit vermögensrechtliche Interessen der Erben betroffen sind und kein Wille entgegensteht",
      "C": "Er verlangt zunächst ein psychiatrisches Gutachten über die Beweggründe des Sohnes, bevor er entscheidet",
      "D": "Er lehnt ab, da die Schweigepflicht mit dem Tod der Patientin fortbesteht und kein Angehöriger Einsicht erhält"
    },
    "answer": "B",
    "explanation": "Nach dem Tod steht das Einsichtsrecht den Erben zu, soweit sie vermögensrechtliche Interessen geltend machen, und nahen Angehörigen bei immateriellen Interessen. Es endet, wenn dem der erklärte oder mutmaßliche Wille des Patienten entgegensteht. Eine pauschale Ablehnung oder Herausgabe wäre falsch.",
    "id": 302
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Bei einer Operation erleidet ein Patient durch falsche Lagerung einen Lagerungsschaden am Arm. Welche Rechtsfolge ist typisch?",
    "options": {
      "A": "Die Haftung entfällt, weil der Patient in die Operation eingewilligt und damit das Lagerungsrisiko übernommen hat",
      "B": "Es liegt kein Fehler vor, wenn der Eingriff selbst indiziert war und fachgerecht durchgeführt wurde",
      "C": "Der Patient muss den Fehler und die Ursächlichkeit beweisen, da Lagerungsschäden allgemeine Operationsrisiken sind",
      "D": "Ein Behandlungsfehler wird vermutet, weil sich ein voll beherrschbares Behandlungsrisiko verwirklicht hat"
    },
    "answer": "D",
    "explanation": "Verwirklicht sich ein voll beherrschbares Risiko aus dem Organisations- und Gerätebereich, etwa Lagerung oder Keimfreiheit, wird nach § 630h BGB ein Behandlungsfehler vermutet. Die Einwilligung in die Operation umfasst keine vermeidbaren Fehler.",
    "id": 303
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Nach einem groben Behandlungsfehler stirbt ein Patient, die Ursächlichkeit ist medizinisch nicht sicher zu klären. Was bewirkt der grobe Fehler?",
    "options": {
      "A": "Er verlängert die Aufbewahrungsfrist der Behandlungsakte auf dreißig Jahre nach dem Behandlungsende",
      "B": "Er führt dazu, dass der Behandelnde zwangsläufig strafrechtlich verurteilt wird, weil Fahrlässigkeit feststeht",
      "C": "Er kehrt die Beweislast um, der Behandelnde muss die fehlende Ursächlichkeit beweisen",
      "D": "Er hebt die Pflicht des Patienten auf, den entstandenen Schaden überhaupt darzulegen und zu beziffern"
    },
    "answer": "C",
    "explanation": "Ein grober Behandlungsfehler, der grundsätzlich geeignet ist, den Schaden herbeizuführen, führt zur Vermutung der Ursächlichkeit. Der Behandelnde muss dann das Gegenteil beweisen. Eine automatische Strafe oder Fristverlängerung folgt daraus nicht.",
    "id": 304
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Der Ehemann einer einwilligungsfähigen Patientin ruft in der Praxis an und fragt nach den Laborbefunden seiner Frau, die davon nichts weiß. Was ist richtig?",
    "options": {
      "A": "Ohne Einwilligung der Patientin darf keine Auskunft erteilt werden, auch nicht an den Ehepartner",
      "B": "Eine allgemeine Auskunft über das Ergebnis ist möglich, Einzelwerte bleiben vertraulich",
      "C": "Dem Ehemann darf Auskunft erteilt werden, da Ehepartner nach dem Gesetz zur Information berechtigt sind",
      "D": "Die Auskunft ist zulässig, wenn der Ehemann die Versichertennummer der Patientin nennen kann"
    },
    "answer": "A",
    "explanation": "Die ärztliche Schweigepflicht gilt auch gegenüber Ehepartnern und Angehörigen, solange die einwilligungsfähige Patientin nicht zugestimmt hat. Die Nennung von Versichertendaten ersetzt keine Einwilligung. Auch ein allgemeines Ergebnis fällt unter die Schweigepflicht.",
    "id": 305
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Patientin ist vor drei Monaten verstorben. Ihre Schwester fragt nach der Diagnose. Wie ist die Schweigepflicht zu beurteilen?",
    "options": {
      "A": "Sie endet mit dem Tod, weil die Persönlichkeitsrechte der Patientin mit ihrem Ableben erloschen sind",
      "B": "Sie besteht über den Tod hinaus, eine Auskunft setzt Einwilligung oder mutmaßlichen Willen der Verstorbenen voraus",
      "C": "Sie endet nach Ablauf eines Jahres, danach sind alle Befunde der Verstorbenen frei zugänglich",
      "D": "Sie gilt noch gegenüber Personen, die nicht mit der Verstorbenen verwandt waren, nicht aber gegenüber der Schwester"
    },
    "answer": "B",
    "explanation": "Die Schweigepflicht besteht nach dem Tod fort. Eine Offenbarung ist nur mit erklärter oder mutmaßlicher Einwilligung der Verstorbenen oder auf gesetzlicher Grundlage zulässig. Eine Befristung kennt das Gesetz nicht, und Verwandtschaft allein genügt nicht.",
    "id": 306
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient mit Epilepsie fährt trotz mehrfacher ärztlicher Belehrung weiter Auto und gefährdet andere. Welche Überlegung ist rechtlich zutreffend?",
    "options": {
      "A": "Der Arzt muss die Polizei sofort und ohne weitere Abwägung informieren, weil eine allgemeine Meldepflicht besteht",
      "B": "Eine Information der Behörde ist erst zulässig, wenn der Patient im Straßenverkehr bereits einen Unfall verursacht hat",
      "C": "Eine Offenbarung kann nach Abwägung als rechtfertigender Notstand zulässig sein, nachdem der Patient gewarnt wurde",
      "D": "Die Schweigepflicht bleibt unantastbar, der Arzt kann lediglich den Behandlungsvertrag mit dem Patienten beenden"
    },
    "answer": "C",
    "explanation": "Bei erheblicher Gefährdung Dritter kann die Offenbarung nach § 34 StGB gerechtfertigt sein, wenn das Interesse an Schutz überwiegt und der Patient zuvor erfolglos gewarnt wurde. Eine allgemeine Meldepflicht besteht nicht, und ein Unfall muss nicht abgewartet werden.",
    "id": 307
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Praxis beauftragt einen externen IT-Dienstleister, der Zugriff auf die Patientendaten erhält. Was verlangt § 203 StGB sinngemäß?",
    "options": {
      "A": "Der Zugriff ist ohne Einwilligung der Patienten zulässig, wenn der Dienstleister seinen Sitz im Ausland hat",
      "B": "Der Dienstleister wird zur Verschwiegenheit verpflichtet und erhält nur den erforderlichen Zugriff",
      "C": "Es ist keine Maßnahme nötig, denn externe Firmen unterliegen von selbst der ärztlichen Schweigepflicht",
      "D": "Die Beauftragung ist verboten, sobald Patientendaten auf einem Server außerhalb der Praxis liegen"
    },
    "answer": "B",
    "explanation": "Mitwirkende Personen und Dienstleister dürfen Geheimnisse erfahren, soweit es für ihre Tätigkeit erforderlich ist. Sie sind zur Geheimhaltung zu verpflichten, sonst droht dem Arzt die Strafbarkeit. Eine automatische Pflicht externer Firmen oder ein generelles Verbot besteht nicht.",
    "id": 308
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine 15-jährige Patientin bittet um ein Rezept für die Pille und möchte nicht, dass ihre Eltern davon erfahren. Wie ist vorzugehen?",
    "options": {
      "A": "Die Eltern sind unverzüglich zu informieren, denn die Schweigepflicht besteht gegenüber Sorgeberechtigten nicht",
      "B": "Die Eltern müssen vor der Verordnung zustimmen, weil Minderjährige keine wirksame Einwilligung erteilen können",
      "C": "Die Verordnung ist erst ab dem vollendeten 18. Lebensjahr zulässig, jüngere Patientinnen sind an die Eltern zu verweisen",
      "D": "Entscheidend ist ihre Einsichts- und Urteilsfähigkeit, dann gilt die Schweigepflicht auch gegenüber den Eltern"
    },
    "answer": "D",
    "explanation": "Bei Minderjährigen kommt es auf die Einsichts- und Urteilsfähigkeit im konkreten Fall an, nicht auf eine starre Altersgrenze. Ist sie gegeben, entscheidet die Jugendliche selbst und der Arzt unterliegt der Schweigepflicht auch gegenüber den Eltern.",
    "id": 309
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Arzt vermutet bei einem Kleinkind Misshandlung. Welche Regelung gibt ihm eine rechtliche Grundlage, das Jugendamt zu informieren?",
    "options": {
      "A": "Das Kinderschutzgesetz erlaubt die Mitteilung nach Abwägung, wenn die Gefährdung anders nicht abzuwenden ist",
      "B": "Es gibt keine solche Befugnis, eine Mitteilung an das Jugendamt wäre ein Bruch der Schweigepflicht",
      "C": "Die Mitteilung ist erst nach der Zustimmung beider Eltern zulässig, die der Arzt vorher einholen muss",
      "D": "Die Meldung ist an die Polizei zu richten, das Jugendamt darf vom Arzt nicht angesprochen werden"
    },
    "answer": "A",
    "explanation": "Bei gewichtigen Anhaltspunkten für eine Kindeswohlgefährdung darf der Arzt nach dem Kinderschutzgesetz das Jugendamt informieren, wenn er mit den Beteiligten gesprochen hat und die Gefahr anders nicht abwendbar ist. Eine Zustimmung der Eltern ist nicht Voraussetzung.",
    "id": 310
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein 78-jähriger Mann wird nach Schlaganfall einwilligungsunfähig aufgenommen. Seine Ehefrau möchte über eine Behandlung entscheiden, es liegt keine Vollmacht vor. Was gilt nach § 1358 BGB?",
    "options": {
      "A": "Der Ehegatte darf nicht entscheiden, es muss zunächst ein Betreuer vom Gericht bestellt werden",
      "B": "Der Ehegatte darf für höchstens sechs Monate in Untersuchungen und Behandlungen einwilligen, ein Gericht ist nicht nötig",
      "C": "Der Ehegatte darf über Operationen entscheiden, aber nicht über Medikamente oder Untersuchungen",
      "D": "Der Ehegatte entscheidet zeitlich unbefristet wie ein Betreuer, ein Gerichtsverfahren ist dafür nicht erforderlich"
    },
    "answer": "B",
    "explanation": "Seit der Betreuungsrechtsreform vertreten sich Ehegatten bei akuter Einwilligungsunfähigkeit für höchstens sechs Monate in Fragen der Gesundheitssorge. Danach ist eine Vollmacht oder Betreuung nötig. Die Vertretung umfasst auch Untersuchungen und Medikamente, ist aber zeitlich begrenzt und keine Betreuerstellung.",
    "id": 311
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Patientin hat eine wirksame Vorsorgevollmacht für ihre Tochter erteilt und ist nun einwilligungsunfähig. Welches Verhältnis gilt zur gerichtlichen Betreuung?",
    "options": {
      "A": "Die Betreuung hat Vorrang, die Vollmacht gilt erst nach einer gerichtlichen Bestätigung durch das Betreuungsgericht",
      "B": "Die Tochter darf entscheiden, wenn die Vollmacht notariell beurkundet wurde, sonst ist sie unwirksam",
      "C": "Die Betreuung ist nachrangig, sie wird nur angeordnet, wenn kein Bevollmächtigter die Angelegenheiten besorgen kann",
      "D": "Die Vollmacht ist ohne Bedeutung, das Gericht bestellt einen Berufsbetreuer, sobald der Patient einwilligungsunfähig wird"
    },
    "answer": "C",
    "explanation": "Das Betreuungsrecht ist am Erforderlichkeitsgrundsatz ausgerichtet. Eine Vorsorgevollmacht hat Vorrang, ein Betreuer wird nur bestellt, wenn sie fehlt oder nicht ausreicht. Eine notarielle Beurkundung ist für Gesundheitsangelegenheiten nicht zwingend.",
    "id": 312
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Welche Voraussetzung muss eine Patientenverfügung nach § 1827 BGB erfüllen, damit sie den Arzt bindet?",
    "options": {
      "A": "Sie muss notariell beglaubigt sein und in einem Abstand von zwei Jahren erneuert werden",
      "B": "Sie gilt bei unheilbaren Erkrankungen im Endstadium, in anderen Situationen hat sie keine Bindungswirkung",
      "C": "Sie gilt erst, wenn die engsten Angehörigen ihr einstimmig zugestimmt haben",
      "D": "Sie liegt schriftlich vor und ihre Festlegungen treffen auf die aktuelle Behandlungssituation zu"
    },
    "answer": "D",
    "explanation": "Eine volljährige Person kann schriftlich festlegen, ob sie in bestimmte Untersuchungen oder Behandlungen einwilligt. Passen die Festlegungen auf die aktuelle Situation, sind sie bindend. Eine Erneuerungspflicht, eine Beschränkung auf das Endstadium oder ein Angehörigenvotum bestehen nicht.",
    "id": 313
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "In einer Patientenverfügung steht nur der Satz „Ich will keine lebenserhaltenden Maßnahmen“. Der Patient ist nun nach Reanimation im Koma. Wie ist vorzugehen?",
    "options": {
      "A": "Der Arzt ermittelt mit dem Vertreter Behandlungswünsche und mutmaßlichen Willen und handelt danach",
      "B": "Die Maßnahmen werden sofort eingestellt, weil der Satz eine eindeutige Festlegung für die Lage enthält",
      "C": "Die Verfügung ist wegen der unklaren Formulierung unwirksam, daher wird alles medizinisch Mögliche unternommen",
      "D": "Der Oberarzt entscheidet, weil Patientenverfügungen für Ärzte medizinisch nicht bindend sind"
    },
    "answer": "A",
    "explanation": "Sehr allgemeine Formulierungen reichen als konkrete Entscheidung oft nicht aus. Dann sind Behandlungswünsche und der mutmaßliche Wille zu ermitteln, im Gespräch zwischen Arzt und Vertreter. Weder automatisches Weiterbehandeln noch sofortiges Abbrechen wird dem gerecht.",
    "id": 314
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient hat der Operation schriftlich zugestimmt, äußert aber im Aufwachraum unmissverständlich, er wolle die begonnene Behandlung nicht mehr. Was gilt?",
    "options": {
      "A": "Der Widerruf ist erst nach Abschluss der laufenden Behandlung möglich und wird dann nachträglich berücksichtigt",
      "B": "Der Widerruf ist unwirksam, weil die schriftliche Einwilligung bis zum Ende der Behandlung bindend bleibt",
      "C": "Der Widerruf gilt, wenn er schriftlich und in Anwesenheit von zwei Zeugen erklärt wird",
      "D": "Die Einwilligung kann jederzeit formlos widerrufen werden, der Widerruf ist zu beachten und zu dokumentieren"
    },
    "answer": "D",
    "explanation": "Nach § 630d BGB kann die Einwilligung jederzeit und ohne Angabe von Gründen formlos widerrufen werden. Die frühere Unterschrift bindet nicht. Der Arzt muss den Widerruf beachten, über Folgen aufklären und dies dokumentieren.",
    "id": 315
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Welche vier Fähigkeiten werden bei der Beurteilung der Einwilligungsfähigkeit üblicherweise geprüft?",
    "options": {
      "A": "Verstehen, Würdigen der eigenen Lage, Abwägen der Folgen und Ausdrücken einer Entscheidung",
      "B": "Zustimmung der Familie, des Hausarztes und der Krankenkasse sowie die Unterschrift des Patienten",
      "C": "Alter, Schulbildung, Muttersprache und Wohnort des Patienten bei der Aufnahme",
      "D": "Orientierung zu Zeit und Ort, Gedächtnis, Rechenfähigkeit und Händigkeit des Patienten"
    },
    "answer": "A",
    "explanation": "Die Einwilligungsfähigkeit zeigt sich in Verständnis der Information, Würdigung der eigenen Situation, Abwägungsfähigkeit und dem Ausdruck einer Wahl. Orientierung oder Gedächtnis allein sind keine Kriterien, und äußere Merkmale wie Alter oder Bildung entscheiden nicht.",
    "id": 316
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Patientin mit leichter Demenz lehnt eine Blutentnahme ab. Eine Kollegin meint, sie sei insgesamt nicht einwilligungsfähig. Was ist richtig?",
    "options": {
      "A": "Die Einwilligungsfähigkeit gilt für alle Entscheidungen gleich, unabhängig von Art und Tragweite der Maßnahme",
      "B": "Die Fähigkeit wird für die konkrete Entscheidung geprüft, eine Diagnose genügt dafür nicht",
      "C": "Mit der Diagnose Demenz ist die Entscheidungsfähigkeit aufgehoben, daher entscheidet ein Betreuer",
      "D": "Wer Dokumente nicht lesen kann, ist für ärztliche Maßnahmen einwilligungsunfähig"
    },
    "answer": "B",
    "explanation": "Einwilligungsfähigkeit ist keine pauschale Eigenschaft. Sie wird für die jeweilige Entscheidung nach Komplexität und Tragweite beurteilt und kann auch bei Demenz noch vorliegen. Eine Diagnose allein begründet keine Einwilligungsunfähigkeit.",
    "id": 317
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient lehnt eine dringend empfohlene Krebsoperation ab. Was ist ärztlich geboten?",
    "options": {
      "A": "Das Gespräch beenden und den Patienten ohne Dokumentation aus der Behandlung entlassen, um Haftung zu vermeiden",
      "B": "Die Entscheidung übergehen und den Eingriff zum Wohl des Patienten vorbereiten, weil Krebs lebensbedrohlich ist",
      "C": "Folgen der Ablehnung erläutern, die Entscheidung respektieren und das Gespräch dokumentieren",
      "D": "Eine Betreuung beim Gericht beantragen, weil die Ablehnung der Operation medizinisch unvernünftig erscheint"
    },
    "answer": "C",
    "explanation": "Ein einwilligungsfähiger Patient darf auch eine notwendige Behandlung ablehnen. Der Arzt klärt über die Konsequenzen auf, respektiert die Entscheidung und dokumentiert sie sorgfältig. Unvernunft allein rechtfertigt weder Zwang noch eine Betreuerbestellung.",
    "id": 318
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient fragt nach einer Operation, ob bei ihm ein Fehler passiert sei. Der Arzt hat tatsächlich einen Fehler bemerkt. Was verlangt § 630c BGB?",
    "options": {
      "A": "Er muss den Fehler sofort der Staatsanwaltschaft melden, sonst macht er sich der Strafvereitelung schuldig",
      "B": "Er darf offenbaren, wenn die Haftpflichtversicherung zugestimmt hat, ohne diese Zustimmung ist es unzulässig",
      "C": "Er muss schweigen, bis ein Gutachter den Fehler bestätigt hat, vorher ist keine Auskunft erlaubt",
      "D": "Auf Nachfrage über erkennbare Umstände informieren, die Auskunft ist im Strafverfahren nur mit seiner Zustimmung verwertbar"
    },
    "answer": "D",
    "explanation": "Nach § 630c BGB sind erkennbare Umstände, die einen Behandlungsfehler nahelegen, auf Nachfrage oder zur Abwendung von Gesundheitsgefahren mitzuteilen. Die Information darf in Straf- und Bußgeldverfahren nur mit Zustimmung des Behandelnden verwertet werden. Eine Pflicht zur Selbstanzeige besteht nicht.",
    "id": 319
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Patientin möchte eine Leistung, die nicht von der Krankenkasse übernommen wird. Was muss die Ärztin nach § 630c BGB vorab tun?",
    "options": {
      "A": "Den Patienten vor der Behandlung in Textform über die voraussichtlichen Kosten informieren",
      "B": "Die Kosten erst mit der Rechnung nennen, weil eine Vorabinformation bei Praxen nicht vorgeschrieben ist",
      "C": "Die Information entfällt bei Privatpatientinnen, da diese die Kosten selbst übernehmen und bereits kennen",
      "D": "Sich die Kostenübernahme der Krankenkasse nach der Behandlung bestätigen lassen und dann abrechnen"
    },
    "answer": "A",
    "explanation": "Weiß der Behandelnde, dass die Kosten nicht vollständig übernommen werden, oder bestehen Anhaltspunkte dafür, muss er den Patienten vor der Behandlung in Textform über die voraussichtlichen Kosten informieren. Das gilt auch bei Selbstzahlerleistungen in der Praxis.",
    "id": 320
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Wofür steht das „S“ im SPIKES-Protokoll zum Überbringen schlechter Nachrichten?",
    "options": {
      "A": "Schweigen: Der Arzt wartet ab, bis der Patient die Diagnose selbst ausspricht",
      "B": "Setting: ein ruhiger, ungestörter Rahmen mit ausreichender Zeit wird vorbereitet",
      "C": "Sicherheit: Der Patient wird zunächst von der Unheilbarkeit seiner Erkrankung überzeugt",
      "D": "Strategie: Der Behandlungsplan wird zu Beginn des Gesprächs bereits in allen Einzelheiten festgelegt"
    },
    "answer": "B",
    "explanation": "SPIKES beginnt mit Setting, also der Vorbereitung von Ort, Zeit und Anwesenden. Die weiteren Schritte sind Perception, Invitation, Knowledge, Emotions und Strategy mit Summary. Der Behandlungsplan folgt erst am Ende.",
    "id": 321
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Ärztin sagt zu einem weinenden Patienten: „Ich sehe, wie sehr Sie das erschüttert, das ist nachvollziehbar.“ Welcher Baustein des NURSE-Modells ist das vor allem?",
    "options": {
      "A": "Exploring: gezieltes Nachfragen nach medizinischen Details der Erkrankung",
      "B": "Understanding: Erklärung der Pathophysiologie in einfacher Sprache für Laien",
      "C": "Respecting: Wertschätzung und Anerkennung der Gefühle ohne Bewertung",
      "D": "Naming: Zuordnung einer Diagnose zu einem medizinischen Fachbegriff"
    },
    "answer": "C",
    "explanation": "NURSE steht für Naming, Understanding, Respecting, Supporting und Exploring. Die Anerkennung der Gefühle als nachvollziehbar und wertzuschätzen entspricht dem Baustein Respecting, nicht der Wissensvermittlung oder Diagnosestellung.",
    "id": 322
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Bevor der Arzt die Biopsie-Diagnose Krebs mitteilt, sagt er: „Ich habe leider keine guten Nachrichten.“ Wozu dient dieser Satz?",
    "options": {
      "A": "Er stellt sicher, dass der Patient den Raum verlässt und später erneut angerufen wird",
      "B": "Er ist ein Warnschuss, der den Patienten auf die schlechte Nachricht vorbereitet",
      "C": "Er dient der Dokumentation, dass die Aufklärung des Patienten begonnen hat",
      "D": "Er ersetzt die Aufklärung über Behandlungsmöglichkeiten und Risiken im weiteren Gespräch"
    },
    "answer": "B",
    "explanation": "Ein sogenannter Warnschuss kündigt an, dass eine ernste Mitteilung folgt, und gibt dem Patienten Zeit, sich innerlich darauf einzustellen. Er ersetzt weder Informationen noch Dokumentation und soll den Patienten nicht abschrecken.",
    "id": 323
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Welche Gesprächstechnik beschreibt das Vorgehen „erfragen, informieren, erneut erfragen“ bei der Informationsvermittlung?",
    "options": {
      "A": "Teach-back: Der Patient wiederholt die Aufklärung in dem Wortlaut, den der Arzt gewählt hat",
      "B": "Motivational Interviewing: Der Arzt versucht gezielt, den Widerstand des Patienten zu überwinden",
      "C": "Shared Decision Making: Die Entscheidung trifft der Patient, der Arzt gibt keine Empfehlung ab",
      "D": "Ask-Tell-Ask: Vorwissen erfragen, passende Information geben, Verständnis und Reaktion erneut erfragen"
    },
    "answer": "D",
    "explanation": "Ask-Tell-Ask erfragt zuerst, was der Patient wissen will, gibt dann dosierte Information und überprüft anschließend Verständnis und Gefühle. Teach-back verlangt die Wiedergabe in eigenen Worten, aber nicht auswendig.",
    "id": 324
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Beim Shared Decision Making nach Elwyn werden häufig drei Gesprächsphasen unterschieden. Welche sind das?",
    "options": {
      "A": "Anamnese, Befund und Therapie als Abschnitte eines gemeinsamen Gesprächs",
      "B": "Aufklärung, Einwilligung und Dokumentation als Pflichten des Behandelnden",
      "C": "Team Talk, Option Talk und Decision Talk",
      "D": "Setting, Knowledge und Strategy als Stufen des Überbringens schlechter Nachrichten"
    },
    "answer": "C",
    "explanation": "Das Drei-Gespräche-Modell beginnt mit dem Team Talk, in dem die Partnerschaft betont wird. Im Option Talk werden Alternativen mit Vor- und Nachteilen erklärt, im Decision Talk werden Präferenzen geklärt und Entscheidungen getroffen.",
    "id": 325
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein türkischsprachiger Patient versteht kaum Deutsch. Sein 12-jähriger Sohn bietet an zu übersetzen. Was ist ärztlich angemessen?",
    "options": {
      "A": "Einen professionellen Dolmetscher einsetzen, Kinder und Angehörige sind dafür nicht geeignet",
      "B": "Den Sohn übersetzen lassen, weil er die Familie am besten kennt und die Untersuchung beschleunigt wird",
      "C": "Dem Patienten einen Aufklärungsbogen auf Deutsch aushändigen und die Unterschrift einholen",
      "D": "Die Aufklärung entfällt, weil sie bei Sprachbarrieren rechtlich nicht wirksam durchführbar ist"
    },
    "answer": "A",
    "explanation": "Aufklärung muss für den Patienten verständlich sein. Dafür sind professionelle Dolmetscher oder qualifizierte Sprachmittler zu nutzen. Kinder dürfen nicht belastet werden, und Angehörige können Inhalte verkürzen oder verfälschen.",
    "id": 326
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient soll das Risiko eines Schlaganfalls unter zwei Therapien vergleichen. Welche Darstellung ist am besten verständlich?",
    "options": {
      "A": "Die Odds Ratio mit Konfidenzintervall und dem zugehörigen p-Wert",
      "B": "Verbale Beschreibungen wie „selten“ und „häufig“, ohne eine Zahl anzugeben",
      "C": "Relative Risikoreduktion in Prozent, ohne die Ausgangsrate der Ereignisse zu nennen",
      "D": "Natürliche Häufigkeiten, etwa „von 100 Patienten erleiden 4 beziehungsweise 2 einen Schlaganfall“"
    },
    "answer": "D",
    "explanation": "Natürliche Häufigkeiten mit gleichem Bezugsrahmen lassen sich am besten erfassen. Relative Risiken ohne Ausgangsrisiko wirken übertrieben, verbale Begriffe werden individuell sehr verschieden verstanden, und Odds Ratios sind für Laien schwer interpretierbar.",
    "id": 327
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Die Angehörigen eines 80-jährigen Mannes bitten den Arzt, ihm die Krebsdiagnose zu verschweigen. Wie geht der Arzt vor?",
    "options": {
      "A": "Er trägt die Diagnose in die Akte ein und äußert sich dem Patienten gegenüber nicht mehr dazu",
      "B": "Er verschweigt die Diagnose, weil die Familie den Patienten am besten kennt und seine Belastbarkeit einschätzen kann",
      "C": "Er fragt den Patienten, was er wissen möchte, und richtet sich nach dessen Wunsch",
      "D": "Er teilt die Diagnose zuerst den Angehörigen mit und überlässt es ihnen, ob der Patient informiert wird"
    },
    "answer": "C",
    "explanation": "Der einwilligungsfähige Patient hat ein Recht auf Information, aber auch auf Nichtwissen. Der Arzt erkundet behutsam seinen Wunsch. Angehörige haben ohne Einwilligung keinen Anspruch auf Auskunft und dürfen nicht über den Informationsumfang entscheiden.",
    "id": 328
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Bei einem Patienten auf der Intensivstation ist das Therapieziel von Heilung auf Symptomkontrolle umgestellt worden. Welche Aussage zur Entscheidungsfindung ist richtig?",
    "options": {
      "A": "Der Arzt entscheidet, der Patientenwille ist für die Therapiebegrenzung ohne rechtliche Bedeutung",
      "B": "Die Indikation wird ärztlich geprüft, der Patientenwille entscheidet über Fortführung oder Begrenzung mit",
      "C": "Das Betreuungsgericht muss eine Therapiebegrenzung vorher genehmigen, auch wenn sich alle Beteiligten einig sind",
      "D": "Die Familie bestimmt, welche Maßnahmen weitergeführt werden, die ärztliche Indikation spielt dabei keine Rolle"
    },
    "answer": "B",
    "explanation": "Die Entscheidung entsteht zweistufig: Zuerst stellt der Arzt fest, welche Maßnahme medizinisch indiziert ist, dann wird die Einwilligung des Patienten oder seines Vertreters anhand von Willen oder mutmaßlichem Willen eingeholt. Das Gericht wird nur bei Dissens eingeschaltet.",
    "id": 329
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Welche Aussage zur Sterbehilfe nach dem Urteil des Bundesverfassungsgerichts von 2020 trifft zu?",
    "options": {
      "A": "§ 217 StGB wurde für nichtig erklärt, die Tötung auf Verlangen bleibt strafbar",
      "B": "Das Urteil betrifft die Verbindlichkeit von Patientenverfügungen und nicht den assistierten Suizid",
      "C": "Das Gericht hat die Suizidhilfe für alle Beteiligten ausdrücklich verboten und mit Strafe bedroht",
      "D": "Die ärztliche Tötung auf Verlangen wurde seitdem straffrei gestellt und ist Teil der Behandlung"
    },
    "answer": "A",
    "explanation": "Das Bundesverfassungsgericht erklärte am 26. Februar 2020 den Straftatbestand der geschäftsmäßigen Förderung der Selbsttötung für nichtig und betonte das Recht auf selbstbestimmtes Sterben. Die Tötung auf Verlangen bleibt nach § 216 StGB strafbar. Ärztliche Berufsrecht und Gesetzgebung bleiben offen.",
    "id": 330
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Der Arzt hält eine Operation für geboten, der Betreuer lehnt sie für den einwilligungsunfähigen Patienten ab, die Ablehnung gefährdet das Leben. Was ist vorgesehen?",
    "options": {
      "A": "Der Arzt operiert ohne weitere Prüfung, weil er die Einwilligung des Betreuers bei Lebensgefahr ersetzen darf",
      "B": "Die Staatsanwaltschaft entscheidet über die Operation innerhalb von 24 Stunden nach Anzeige",
      "C": "Die Operation unterbleibt, ein Gericht darf in die Entscheidungen eines Betreuers nicht eingreifen",
      "D": "Das Betreuungsgericht wird eingeschaltet, wenn Arzt und Betreuer sich bei Lebensgefahr nicht einigen"
    },
    "answer": "D",
    "explanation": "Bei Meinungsunterschieden zwischen Arzt und Betreuer über Einwilligung, Nichteinwilligung oder Widerruf in eine gefährliche Maßnahme muss das Betreuungsgericht entscheiden. Der Arzt kann die Entscheidung des Vertreters nicht eigenmächtig ersetzen.",
    "id": 331
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine verwirrte Patientin wird zur eigenen Sicherheit im Bett fixiert, der Zustand wird absehbar länger andauern. Was ist rechtlich zu beachten?",
    "options": {
      "A": "Fixierungen sind in Krankenhäusern verboten und selbst in akuten Gefahrenlagen nicht zu rechtfertigen",
      "B": "Länger dauernde Fixierungen brauchen eine gerichtliche Genehmigung",
      "C": "Die Fixierung ordnet der Arzt frei an, sofern Pflegekräfte sie in der Akte erwähnen",
      "D": "Die Zustimmung der Familie macht eine Fixierung auch über längere Zeit rechtmäßig"
    },
    "answer": "B",
    "explanation": "Freiheitsentziehende Maßnahmen wie Fixierungen sind genehmigungspflichtig, wenn sie über einen längeren Zeitraum oder regelmäßig erfolgen. In akuten Notlagen ist sofortiges Handeln erlaubt, die gerichtliche Entscheidung ist dann nachzuholen. Ein Familienvotum ersetzt sie nicht.",
    "id": 332
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Welche Aussage zur elektronischen Patientenakte (ePA) ist zutreffend?",
    "options": {
      "A": "Sie ersetzt die Dokumentationspflicht des Arztes in der eigenen Behandlungsakte",
      "B": "Sie wird erst angelegt, wenn der Versicherte schriftlich einen Antrag in der Praxis gestellt hat",
      "C": "Sie wird nach dem Widerspruchsprinzip angelegt, Versicherte können widersprechen",
      "D": "Ihre Daten sind für alle Praxen und für Arbeitgeber ohne Beschränkung abrufbar"
    },
    "answer": "C",
    "explanation": "Die ePA wird für gesetzlich Versicherte nach dem Opt-out-Prinzip angelegt, der Versicherte kann widersprechen und Zugriffe steuern. Die ärztliche Dokumentation in der eigenen Behandlungsakte bleibt Pflicht. Arbeitgeber haben keinen Zugriff.",
    "id": 333
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Vor einer planbaren Kniegelenkprothese möchte der Patient eine zweite fachliche Meinung einholen. Was gilt in der gesetzlichen Krankenversicherung?",
    "options": {
      "A": "Für bestimmte planbare Eingriffe besteht nach § 27b SGB V ein Anspruch auf eine ärztliche Zweitmeinung",
      "B": "Es besteht kein Anspruch, die Zweitmeinung ist eine Privatleistung des Patienten",
      "C": "Die Zweitmeinung darf vom Operateur selbst abgegeben werden, damit die Haftungsfrage klar bleibt",
      "D": "Der Anspruch besteht für Notfalleingriffe, die unmittelbar vor der Operation anstehen"
    },
    "answer": "A",
    "explanation": "Das Gesetz sieht für bestimmte mengenanfällige planbare Eingriffe einen Anspruch auf Einholung einer Zweitmeinung vor. Der Arzt, der die Indikation stellt, muss auf diesen Anspruch hinweisen. Der Zweitmeinungsgeber darf den Eingriff nicht selbst durchführen.",
    "id": 334
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein 12-jähriger Junge benötigt eine Impfung. Der getrennt lebende Vater erscheint mit ihm allein. Was gilt nach dem Dreistufenmodell der Rechtsprechung?",
    "options": {
      "A": "Die Entscheidung des Kindes genügt, weil Zwölfjährige als einwilligungsfähig gelten",
      "B": "Die Impfung ist nach Zustimmung des Jugendamtes zulässig, vorher nicht",
      "C": "Die Einwilligung beider Eltern ist bei einer Impfung persönlich und schriftlich einzuholen",
      "D": "Bei Routinemaßnahmen darf der Arzt auf die Einwilligung des anwesenden Elternteils vertrauen"
    },
    "answer": "D",
    "explanation": "Nach der Rechtsprechung darf der Arzt bei Routineeingriffen davon ausgehen, dass der erschienene Elternteil auch für den anderen handelt. Bei schwerwiegenden Eingriffen ist die Zustimmung beider Eltern zu klären. Die Einsichtsfähigkeit des Kindes wird zusätzlich berücksichtigt.",
    "id": 335
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Welcher Standard schuldet der Behandelnde nach § 630a BGB bei der Behandlung?",
    "options": {
      "A": "Die Behandlung mit dem Ziel einer Heilung als geschuldetem Erfolg des Vertrags",
      "B": "Die Behandlung nach der Erfahrung des einzelnen Arztes, auch wenn sie von Leitlinien abweicht",
      "C": "Die Behandlung nach den zum Zeitpunkt der Behandlung bestehenden, allgemein anerkannten fachlichen Standards",
      "D": "Die Behandlung nach der neuesten experimentellen Methode, auch ohne belegte Erfahrung"
    },
    "answer": "C",
    "explanation": "Der Behandlungsvertrag verpflichtet zur Behandlung nach dem allgemein anerkannten Standard, nicht zu einem Heilungserfolg. Der Standard bestimmt sich nach dem Wissensstand zum Zeitpunkt der Behandlung. Abweichungen sind möglich, müssen aber begründet werden.",
    "id": 336
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Angehöriger schreit im Wartezimmer und beschuldigt das Team, die Mutter zu spät behandelt zu haben. Welche erste Reaktion ist kommunikativ am besten?",
    "options": {
      "A": "Sachlich widersprechen und die Abläufe sofort ausführlich rechtfertigen, damit keine Missverständnisse entstehen",
      "B": "Ruhig bleiben, einen ungestörten Ort anbieten, das Gefühl benennen und zuhören",
      "C": "Den Angehörigen auffordern, das Gebäude zu verlassen, ohne ein Gespräch anzubieten",
      "D": "Dem Angehörigen recht geben und einen Behandlungsfehler einräumen, um die Lage zu beruhigen"
    },
    "answer": "B",
    "explanation": "Bei Wut helfen Deeskalation, ein geschützter Rahmen und das Anerkennen der Emotion. Erst danach können Fakten ruhig besprochen werden. Vorschnelle Rechtfertigung eskaliert, ein Schuldeingeständnis ohne Prüfung ist unangemessen.",
    "id": 337
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient mit Diabetes sagt: „Ich weiß, dass ich abnehmen sollte, aber ich schaffe es nicht.“ Welche Reaktion entspricht der motivierenden Gesprächsführung?",
    "options": {
      "A": "Beide Seiten der Ambivalenz würdigen und offen fragen, was Veränderung ihm bedeuten würde",
      "B": "Das Thema nicht weiter ansprechen, weil Motivation vom Arzt nicht beeinflussbar ist",
      "C": "Den Plan sofort vorgeben und den Patienten bitten, ihn zu unterschreiben",
      "D": "Ihm die Folgen der Adipositas eindringlich vorhalten, bis er den Plan akzeptiert"
    },
    "answer": "A",
    "explanation": "Die motivierende Gesprächsführung arbeitet mit Empathie, offenen Fragen, Spiegeln und Zusammenfassen, um Ambivalenz zu klären und intrinsische Motivation zu stärken. Konfrontation und Druck erzeugen eher Widerstand.",
    "id": 338
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Arbeitgeber bittet den Hausarzt telefonisch um Auskunft, woran ein Mitarbeiter erkrankt ist. Wie ist zu verfahren?",
    "options": {
      "A": "Der Arzt schickt dem Arbeitgeber die Akte, damit dieser die Lage selbst beurteilen kann",
      "B": "Die Diagnose wird mitgeteilt, weil der Arbeitgeber das Gehalt fortzahlt und ein berechtigtes Interesse hat",
      "C": "Die Diagnose wird genannt, wenn sie ansteckend ist, ohne dass eine weitere Prüfung erfolgt",
      "D": "Ohne Einwilligung wird keine Diagnose mitgeteilt, die Arbeitsunfähigkeitsbescheinigung genügt dem Arbeitgeber"
    },
    "answer": "D",
    "explanation": "Diagnosen unterliegen der Schweigepflicht, der Arbeitgeber erhält nur die Bescheinigung der Arbeitsunfähigkeit ohne Diagnose. Eine Offenbarung erfordert die Einwilligung des Patienten oder eine gesetzliche Grundlage.",
    "id": 339
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Praxis möchte Patientinnen per Videosprechstunde beraten. Welche berufsrechtliche Voraussetzung gilt sinngemäß?",
    "options": {
      "A": "Fernbehandlung ist berufsrechtlich untersagt, eine Beratung muss in der Praxis erfolgen",
      "B": "Die Aufklärung entfällt in der Videosprechstunde, weil kein Eingriff am Körper des Patienten erfolgt",
      "C": "Beratung per Video ist im Einzelfall erlaubt, wenn sie ärztlich vertretbar bleibt",
      "D": "Videosprechstunden sind zulässig, wenn zuvor mindestens dreimal ein persönlicher Kontakt stattfand"
    },
    "answer": "C",
    "explanation": "Die Berufsordnung erlaubt Fernbehandlung, wenn sie im Einzelfall ärztlich vertretbar ist, die erforderliche Sorgfalt gewahrt wird und der Patient über die Besonderheiten aufgeklärt wird. Aufklärungs- und Dokumentationspflichten gelten weiter.",
    "id": 340
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Die Polizei verlangt telefonisch die Herausgabe von Behandlungsunterlagen eines Patienten ohne Beschluss. Wie reagiert der Arzt?",
    "options": {
      "A": "Er faxt eine Zusammenfassung, wenn die Polizei einen Dienstausweis nennt und den Fall bezeichnet",
      "B": "Er verweigert die Herausgabe ohne Entbindung oder richterliche Anordnung",
      "C": "Er übergibt die Akte nach einer Woche und informiert den Patienten nicht über die Herausgabe",
      "D": "Er gibt die Unterlagen heraus, weil Behörden bei Ermittlungen Anspruch auf Einsicht haben"
    },
    "answer": "B",
    "explanation": "Ärzte haben ein Zeugnisverweigerungsrecht, und Patientenunterlagen unterliegen einem Beschlagnahmeschutz. Ohne Entbindung von der Schweigepflicht oder gesetzliche Grundlage darf der Arzt nichts herausgeben. Ein telefonischer Ausweis genügt nicht.",
    "id": 341
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Arzt meldet gemäß Infektionsschutzgesetz einen Fall von Masern an das Gesundheitsamt, ohne den Patienten zu fragen. Wie ist das rechtlich zu bewerten?",
    "options": {
      "A": "Zulässig, weil die gesetzliche Meldepflicht die Weitergabe der vorgeschriebenen Angaben ohne Einwilligung rechtfertigt",
      "B": "Unzulässig, weil eine Meldung an das Gesundheitsamt die Zustimmung des Patienten voraussetzt",
      "C": "Unzulässig, solange der Patient minderjährig ist und die Eltern nicht gefragt wurden",
      "D": "Zulässig, aber erst wenn der Patient den Arzt vorher mündlich von der Schweigepflicht entbunden hat"
    },
    "answer": "A",
    "explanation": "Gesetzliche Meldepflichten nach dem Infektionsschutzgesetz rechtfertigen die Weitergabe der vorgeschriebenen Angaben. Eine Einwilligung des Patienten ist nicht erforderlich, die Meldung ist auf das Notwendige begrenzt.",
    "id": 342
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Studie zeigt, dass ein Medikament das Herzinfarktrisiko von 2 auf 1 Prozent senkt. Die Pressemitteilung nennt „Halbierung des Risikos“. Welche Aufklärung ist am angemessensten?",
    "options": {
      "A": "Sagen, das Medikament sei „sehr wirksam“, und auf konkrete Zahlen zum Risiko verzichten",
      "B": "Die Halbierung nennen, weil sie die beeindruckendste und am leichtesten zu merkende Zahl ist",
      "C": "Die Wirkung als Odds Ratio mit p-Wert darstellen, damit der Patient die Statistik prüfen kann",
      "D": "Beide Zahlen nennen: 2 von 100 ohne und 1 von 100 mit Medikament, also ein Unterschied von 1 Prozentpunkt"
    },
    "answer": "D",
    "explanation": "Relative Risikoreduktion klingt groß, ohne Ausgangsrisiko ist sie irreführend. Die absolute Risikoreduktion und die Ausgangsrisiken ermöglichen eine informierte Entscheidung. Ein p-Wert beschreibt keine individuelle Wirkung.",
    "id": 343
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient erhält telefonisch die Mitteilung, dass bei der Laboruntersuchung ein auffälliger Wert gefunden wurde, und soll in vier Wochen wiederkommen. Er erscheint nicht, später wird ein Tumor festgestellt. Worauf kommt es haftungsrechtlich an?",
    "options": {
      "A": "Das Versäumnis des Patienten schließt die Haftung des Arztes aus, die Information spielt keine Rolle",
      "B": "Es kommt auf die Zustimmung der Krankenkasse zur Nachkontrolle an",
      "C": "Es kommt darauf an, ob die Dringlichkeit verständlich vermittelt und dokumentiert wurde",
      "D": "Es kommt auf die Höhe des Wertes an, nicht auf die Art der Information"
    },
    "answer": "C",
    "explanation": "Die Information über Befunde und notwendige Kontrollen gehört zur therapeutischen Aufklärung. Wird die Dringlichkeit nicht verständlich vermittelt und dokumentiert, kann ein Organisationsverschulden vorliegen. Das Versäumnis des Patienten wird dann nur als Mitverschulden berücksichtigt.",
    "id": 344
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Patient hat bei einer Spiegelung der Gabe eines Beruhigungsmittels zugestimmt, später wurde zusätzlich eine Biopsie entnommen, ohne Aufklärung. Was folgt?",
    "options": {
      "A": "Für die Biopsie fehlt eine wirksame Einwilligung, sofern sie nicht unaufschiebbar war",
      "B": "Die Haftung entfällt, wenn die Biopsie ein unauffälliges Ergebnis erbrachte und keine Folgen hatte",
      "C": "Die Einwilligung für die Spiegelung deckt auch ärztlich sinnvolle Erweiterungen ab, eine weitere Aufklärung ist nicht nötig",
      "D": "Die Biopsie ist rechtmäßig, weil sie dem Patienten nützt und dem Zweck der Untersuchung dient"
    },
    "answer": "A",
    "explanation": "Eine Einwilligung gilt nur für das, worüber aufgeklärt wurde. Eine Erweiterung ist ohne neue Einwilligung nur zulässig, wenn sie unaufschiebbar ist. Besser ist es, bekannte mögliche Erweiterungen vorher zu besprechen. Das spätere gute Ergebnis heilt den Mangel nicht.",
    "id": 345
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein kognitiv eingeschränkter Patient kann nach Schlaganfall nicht sprechen, nickt aber bei Fragen deutlich. Wie kann der Arzt die Einwilligung am besten einholen?",
    "options": {
      "A": "Die Einwilligung des Pflegepersonals einholen, weil es den Patienten kennt und seinen Willen deuten kann",
      "B": "Einfache Fragen stellen, Hilfsmittel nutzen, das Verständnis prüfen und das Vorgehen dokumentieren",
      "C": "Den Eingriff durchführen und auf weitere Versuche der Verständigung verzichten, da Nicken genügt",
      "D": "Die Einwilligungsfähigkeit verneinen, weil Sprachfähigkeit Voraussetzung einer wirksamen Einwilligung ist"
    },
    "answer": "B",
    "explanation": "Nicht Sprache, sondern Verständnis und Willensäußerung entscheiden. Mit angepasster Kommunikation, Bildern, Gesten oder Schriftkarten kann der Wille ermittelt werden. Pflegekräfte können nicht anstelle des Patienten einwilligen.",
    "id": 346
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Eine Mitarbeiterin der Praxis fragt, ob sie private Fotos von einer Wunde des Patienten mit ihrem Handy machen darf, um sie dem Oberarzt zu zeigen. Was ist richtig?",
    "options": {
      "A": "Mit Einwilligung des Patienten und über datensichere dienstliche Wege, private Messenger sind ungeeignet",
      "B": "Das ist ohne Rücksprache zulässig, weil das Foto der Behandlung dient und die Weitergabe im Team üblich ist",
      "C": "Das ist untersagt, wenn die Wunde bösartig ist, bei anderen Wunden dürfen Fotos weitergegeben werden",
      "D": "Das ist zulässig, wenn das Gesicht nicht erkennbar ist, unabhängig vom gewählten Übertragungsweg"
    },
    "answer": "A",
    "explanation": "Fotos sind personenbezogene Gesundheitsdaten. Sie dürfen nur mit Einwilligung und über geschützte Systeme erstellt und weitergegeben werden. Private Geräte und Messenger erfüllen die Anforderungen an Datenschutz und Schweigepflicht in der Regel nicht.",
    "id": 347
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Ein Arzt hört beim Gespräch mit einem Patienten, dass dieser Suizidgedanken äußert. Der Patient bittet um Vertraulichkeit. Welche Überlegung ist richtig?",
    "options": {
      "A": "Die Schweigepflicht bleibt auch bei unmittelbarer Lebensgefahr bestehen, eine Weitergabe wäre strafbar",
      "B": "Das Thema wird nicht angesprochen, damit die Gedanken nicht durch Nachfragen verstärkt werden",
      "C": "Der Arzt muss sofort die Angehörigen informieren, ohne die Gefährdung zuvor einzuschätzen",
      "D": "Er fragt offen nach Suizidgedanken, schätzt die akute Gefahr ein und kann bei Gefahr nach Abwägung offenbaren"
    },
    "answer": "D",
    "explanation": "Offenes Nachfragen verstärkt Suizidalität nicht. Bei akuter Eigengefährdung kann eine Offenbarung nach Abwägung gerechtfertigt sein, ebenso eine notwendige Unterbringung nach Landesrecht. Eine automatische Information der Angehörigen ist nicht geboten.",
    "id": 348
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "In welchem Fall darf eine ärztliche Zwangsmaßnahme bei einer Betreuten nach dem Betreuungsrecht in Betracht kommen?",
    "options": {
      "A": "Bei Widerspruch der Patientin gegen eine Behandlung, wenn der Arzt Eile sieht",
      "B": "Ohne Gericht, wenn der Betreuer der Maßnahme schriftlich zugestimmt hat",
      "C": "Nur bei erheblicher Gefahr, nach Überzeugungsversuch, ohne milderes Mittel und mit gerichtlicher Genehmigung",
      "D": "Wenn der Arzt die Maßnahme medizinisch für sinnvoll und für den Behandlungserfolg wichtig hält"
    },
    "answer": "C",
    "explanation": "Ärztliche Zwangsmaßnahmen sind nur unter strengen Voraussetzungen erlaubt: erheblicher gesundheitlicher Schaden ohne Maßnahme, vorheriger ernsthafter Überzeugungsversuch, kein milderes Mittel und gerichtliche Genehmigung. Die Zustimmung des Betreuers allein genügt nicht.",
    "id": 349
  },
  {
    "domain": "kommunikation_arztrecht",
    "question": "Bei der Besprechung der Prognose einer Palliativpatientin wünscht diese keine Angabe zur Lebenserwartung. Wie geht die Ärztin vor?",
    "options": {
      "A": "Sie bricht das Gespräch ab und beendet die Behandlungsbeziehung, weil Offenheit fehlt",
      "B": "Sie respektiert den Wunsch, bietet ein späteres Gespräch an und bespricht Ziele, Sorgen und Symptome",
      "C": "Sie informiert die Angehörigen und lässt diese entscheiden, welche Informationen der Patient erhält",
      "D": "Sie nennt die Zahl trotzdem, weil Patienten ein Recht auf vollständige Auskunft haben und alles erfahren müssen"
    },
    "answer": "B",
    "explanation": "Patienten haben das Recht, nicht alles wissen zu wollen. Die Ärztin kann anbieten, später zu sprechen, und konzentriert sich auf die Ziele der Patientin. Angehörige sind nur mit deren Einwilligung einzubeziehen.",
    "id": 350
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Eine Fachärztin rechnet bei einem Privatpatienten eine persönliche ärztliche Leistung mit dem 3,0-fachen Satz der GOÄ ab. Was muss sie dafür beachten?",
    "options": {
      "A": "Sie muss vorher die Zustimmung der Beihilfestelle des Patienten einholen.",
      "B": "Eine Begründung wird erst oberhalb des 3,5-fachen Höchstsatzes verlangt.",
      "C": "Es genügt ein mündlicher Hinweis im Gespräch auf den höheren Aufwand.",
      "D": "Sie muss den Faktor schriftlich und auf den Einzelfall bezogen begründen."
    },
    "answer": "D",
    "explanation": "Für persönliche Leistungen gilt der Schwellenwert 2,3. Wer darüber bis zum Höchstsatz 3,5 liegt, muss die Besonderheiten des Einzelfalls schriftlich begründen. Eine Beihilfezustimmung ist nicht vorgesehen, und mündliche Hinweise ersetzen die Begründung nicht.",
    "id": 351
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Patient wünscht eine Behandlung zu einem höheren Faktor als dem Höchstsatz der GOÄ. Welches Vorgehen ist zulässig?",
    "options": {
      "A": "Eine schriftliche Vereinbarung vor der Leistung in einem eigenen Dokument.",
      "B": "Eine Zusatzzeile auf der Rechnung, die den höheren Faktor nachträglich erläutert.",
      "C": "Eine mündliche Absprache im Aufklärungsgespräch, die in der Akte vermerkt wird.",
      "D": "Eine Begründung im Arztbrief, die der Rechnung beigelegt wird."
    },
    "answer": "A",
    "explanation": "Das Überschreiten des Höchstsatzes ist nur durch eine abweichende Vereinbarung möglich. Diese muss schriftlich, vor der Leistungserbringung und getrennt von anderen Erklärungen erfolgen. Nachträgliche Begründungen oder mündliche Absprachen reichen nicht.",
    "id": 352
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Welche Faktoren gelten in der GOÄ als Schwellenwert, bis zu dem ohne besondere Begründung abgerechnet werden darf?",
    "options": {
      "A": "2,0 für persönliche ärztliche Leistungen, 1,5 für technische Leistungen, 1,0 für Laborleistungen",
      "B": "3,5 für persönliche ärztliche Leistungen, 2,5 für technische Leistungen, 1,3 für Laborleistungen",
      "C": "2,3 für persönliche ärztliche Leistungen, 1,8 für technische Leistungen, 1,15 für Laborleistungen",
      "D": "1,8 für persönliche ärztliche Leistungen, 2,3 für technische Leistungen, 1,15 für Laborleistungen"
    },
    "answer": "C",
    "explanation": "Die Schwellenwerte betragen 2,3, 1,8 und 1,15. Die Zahlen 3,5, 2,5 und 1,3 sind die Höchstsätze. Die Reihenfolge der Leistungsarten darf nicht vertauscht werden.",
    "id": 353
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein gesetzlich Versicherter verlangt eine MRT-Untersuchung der Lendenwirbelsäule bei unkomplizierten Rückenschmerzen ohne Warnzeichen. Welcher Grundsatz des SGB V spricht gegen die Leistung zulasten der Kasse?",
    "options": {
      "A": "Leistungen müssen ausreichend, zweckmäßig und wirtschaftlich sein und dürfen das Maß des Notwendigen nicht überschreiten.",
      "B": "Leistungen der Kassen sind durch die Höhe der gezahlten Beiträge des einzelnen Versicherten begrenzt.",
      "C": "Bildgebende Verfahren dürfen im ambulanten Bereich erst mit vorheriger Genehmigung der Kassenärztlichen Vereinigung erfolgen.",
      "D": "Der Versicherte trägt bei Wunschleistungen regelmäßig die Hälfte der Kosten selbst."
    },
    "answer": "A",
    "explanation": "Das Wirtschaftlichkeitsgebot verlangt, dass Leistungen ausreichend, zweckmäßig und wirtschaftlich sind und das Notwendige nicht überschreiten. Ohne Warnzeichen ist die frühe Bildgebung nicht notwendig. Beitragshöhe und pauschale Genehmigungspflichten spielen dabei keine Rolle.",
    "id": 354
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Eine Arbeitnehmerin ist seit fünf Wochen wegen eines Bandscheibenvorfalls arbeitsunfähig und wird es voraussichtlich bleiben. Wer zahlt ab der siebten Woche?",
    "options": {
      "A": "Der Arbeitgeber zahlt das Gehalt weiter, bis die Rentenversicherung die Reha bewilligt hat.",
      "B": "Die Rentenversicherung übernimmt die Zahlung, sobald die Arbeitsunfähigkeit länger als sechs Wochen dauert.",
      "C": "Die Krankenkasse zahlt Krankengeld, nachdem die Entgeltfortzahlung des Arbeitgebers von sechs Wochen endet.",
      "D": "Die Berufsgenossenschaft zahlt Verletztengeld, weil die Erkrankung durch die Arbeit mitverursacht sein kann."
    },
    "answer": "C",
    "explanation": "Der Arbeitgeber zahlt bis zu sechs Wochen Entgeltfortzahlung für dieselbe Krankheit. Danach springt bei gesetzlich Versicherten die Krankenkasse mit Krankengeld ein. Die Berufsgenossenschaft ist nur bei Arbeitsunfall oder Berufskrankheit zuständig.",
    "id": 355
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wie hoch ist das Krankengeld der gesetzlichen Krankenversicherung?",
    "options": {
      "A": "80 Prozent des Nettoarbeitsentgelts, bei Kindern im Haushalt mit einem Zuschlag",
      "B": "60 Prozent des Bruttoarbeitsentgelts, mindestens jedoch der aktuelle Bürgergeldsatz",
      "C": "70 Prozent des Bruttoarbeitsentgelts, höchstens 90 Prozent des Nettoarbeitsentgelts",
      "D": "90 Prozent des Bruttoarbeitsentgelts, begrenzt durch die Beitragsbemessungsgrenze"
    },
    "answer": "C",
    "explanation": "Das Krankengeld beträgt 70 Prozent des Bruttos und darf 90 Prozent des Nettos nicht übersteigen. Die anderen Werte vermischen Brutto- und Nettobezug oder erfinden Zuschläge.",
    "id": 356
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Patient mit chronischer Depression war wegen derselben Erkrankung wiederholt arbeitsunfähig. Wie lange besteht Anspruch auf Krankengeld?",
    "options": {
      "A": "Höchstens 52 Wochen innerhalb von zwei Jahren, danach beginnt die Erwerbsminderungsrente",
      "B": "Ohne zeitliche Grenze, solange der behandelnde Arzt die Arbeitsunfähigkeit weiter bescheinigt",
      "C": "Höchstens 78 Wochen pro Kalenderjahr, danach beginnt der Anspruch im Folgejahr neu",
      "D": "Höchstens 78 Wochen innerhalb von drei Jahren für dieselbe Krankheit, die Zeit der Entgeltfortzahlung eingerechnet"
    },
    "answer": "D",
    "explanation": "Der Anspruch ist auf 78 Wochen je Blockfrist von drei Jahren wegen derselben Krankheit begrenzt, einschließlich der Entgeltfortzahlung. Er beginnt nicht jährlich neu und besteht nicht unbegrenzt.",
    "id": 357
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Stationsarzt entlässt eine Patientin am Freitagnachmittag. Für wie lange darf er im Rahmen des Entlassmanagements Arbeitsunfähigkeit bescheinigen?",
    "options": {
      "A": "Bis zu sieben Tage nach der Entlassung",
      "B": "Bis zu 14 Tage nach der Entlassung",
      "C": "Bis zum Ende der laufenden Kalenderwoche",
      "D": "Bis zum ersten Termin beim Hausarzt, höchstens drei Tage"
    },
    "answer": "A",
    "explanation": "Beim Entlassmanagement dürfen Krankenhausärzte Arbeitsunfähigkeit für bis zu sieben Tage feststellen und auch Arzneimittel und Heilmittel für kurze Zeit verordnen. Die längere Weiterbehandlung übernimmt der niedergelassene Arzt.",
    "id": 358
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Welche Regel gilt für Arzneimittelverordnungen beim Entlassmanagement im Krankenhaus?",
    "options": {
      "A": "Es dürfen Arzneimittel als Muster aus der Krankenhausapotheke mitgegeben werden.",
      "B": "Es darf die kleinste Packung für die Zeit bis zum Hausarzt verordnet werden.",
      "C": "Es dürfen Packungen für drei Monate verordnet werden, damit der Hausarzt entlastet wird.",
      "D": "Es dürfen Medikamente verordnet werden, aber keine Betäubungsmittel und keine Antibiotika."
    },
    "answer": "B",
    "explanation": "Die Verordnung beim Entlassmanagement ist auf die kleinste Packungsgröße und eine kurze Versorgungsdauer begrenzt. Danach setzt der ambulante Arzt die Therapie fort.",
    "id": 359
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Krankenhaus rechnet einen Fall mit einer Bewertungsrelation von 1,5 ab. Der Landesbasisfallwert beträgt 4.000 Euro. Welcher Erlös ergibt sich für diese DRG?",
    "options": {
      "A": "5.500 Euro, weil die Bewertungsrelation zum Basisfallwert addiert wird.",
      "B": "2.667 Euro, weil der Basisfallwert durch die Bewertungsrelation geteilt wird.",
      "C": "4.000 Euro, weil Fälle innerhalb des Landes gleich vergütet werden.",
      "D": "6.000 Euro, weil beide Werte miteinander multipliziert werden."
    },
    "answer": "D",
    "explanation": "Die Fallpauschale ergibt sich aus der Bewertungsrelation mal dem Landesbasisfallwert, also 1,5 mal 4.000 gleich 6.000 Euro. Addition oder Division sind nicht Teil der Berechnung.",
    "id": 360
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Nach welcher Regel wird die Hauptdiagnose eines stationären Falls in den Kodierrichtlinien bestimmt?",
    "options": {
      "A": "Es ist die Diagnose, die den höchsten Erlös nach dem Fallpauschalenkatalog erzielt.",
      "B": "Es ist die Diagnose, die nach Analyse hauptsächlich die Veranlassung des Krankenhausaufenthalts war.",
      "C": "Es ist die zuerst gestellte Diagnose bei der Aufnahme, auch wenn sie sich später als falsch erweist.",
      "D": "Es ist die schwerste Erkrankung des Patienten, unabhängig vom Anlass der Behandlung."
    },
    "answer": "B",
    "explanation": "Die Hauptdiagnose ist die nach Analyse für die Aufnahme hauptverantwortliche Diagnose. Erlösmaximierung ist kein Kriterium, und die Aufnahmediagnose kann sich im Verlauf ändern.",
    "id": 361
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Patient wird deutlich vor der unteren Grenzverweildauer entlassen. Welche Folge hat das im DRG-System?",
    "options": {
      "A": "Der Fall wird als ambulante Behandlung neu eingestuft und mit dem EBM vergütet.",
      "B": "Die Fallpauschale bleibt unverändert, weil sie unabhängig von der Verweildauer gilt.",
      "C": "Es wird ein tagesbezogener Abschlag von der Fallpauschale vorgenommen.",
      "D": "Das Krankenhaus erhält einen Zuschlag, weil es Betten schneller wieder freigibt."
    },
    "answer": "C",
    "explanation": "Wird die untere Grenzverweildauer unterschritten, mindert ein tagesbezogener Abschlag den Erlös. Überschreitet der Aufenthalt die obere Grenze, gibt es Zuschläge je Tag.",
    "id": 362
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Eine Patientin wird nach Entlassung wegen einer Komplikation innerhalb der oberen Grenzverweildauer erneut in derselben Basis-DRG aufgenommen. Wie wird abgerechnet?",
    "options": {
      "A": "Beide Aufenthalte werden getrennt, jeweils mit voller Fallpauschale abgerechnet.",
      "B": "Beide Aufenthalte werden zu einem Fall zusammengeführt und neu gruppiert.",
      "C": "Der zweite Aufenthalt wird ambulant über den EBM abgerechnet.",
      "D": "Der zweite Aufenthalt wird ohne Vergütung als Garantieleistung erbracht."
    },
    "answer": "B",
    "explanation": "Die Fallzusammenführung soll verhindern, dass durch Entlassung und Wiederaufnahme zweimal die volle Pauschale entsteht. Dazu werden beide Aufenthalte als ein Fall betrachtet.",
    "id": 363
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Mit welchem Schlüssel werden operative Eingriffe und Prozeduren im stationären Fall kodiert?",
    "options": {
      "A": "Mit der ICD-10-GM, ergänzt um Zusatzkennzeichen",
      "B": "Mit dem EBM, weil dieser die Leistungen beschreibt",
      "C": "Mit der GOÄ, weil sie für Operationen die Ziffern vorgibt",
      "D": "Mit dem Operationen- und Prozedurenschlüssel (OPS)"
    },
    "answer": "D",
    "explanation": "Diagnosen werden mit der ICD-10-GM kodiert, Prozeduren mit dem OPS. EBM und GOÄ sind Gebührenordnungen für die ambulante Abrechnung.",
    "id": 364
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wie werden Pflegepersonalkosten im Krankenhaus seit 2020 vergütet?",
    "options": {
      "A": "Über zusätzliche Zuschläge, die an die Fallzahl der jeweiligen Station gebunden sind",
      "B": "Über ein eigenes Pflegebudget nach dem Selbstkostendeckungsprinzip",
      "C": "Über den Landesbasisfallwert, der um einen festen Prozentsatz angehoben wurde",
      "D": "Über die Kassenärztliche Vereinigung, die das Budget auf Praxen und Kliniken verteilt"
    },
    "answer": "B",
    "explanation": "Seit 2020 werden Pflegepersonalkosten aus den Fallpauschalen herausgenommen und über ein krankenhausindividuelles Pflegebudget erstattet. Es folgt dem Selbstkostendeckungsprinzip.",
    "id": 365
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wie ist die Finanzierung der Krankenhäuser in Deutschland grundsätzlich aufgeteilt?",
    "options": {
      "A": "Der Bund trägt die Investitionskosten, die Krankenkassen zahlen die Gehälter der Pflege.",
      "B": "Die Länder zahlen die Investitionen, die Krankenkassen die laufenden Behandlungskosten.",
      "C": "Die Länder tragen die Betriebskosten, die Kommunen die Investitionen in Geräte.",
      "D": "Die Krankenkassen tragen beides, die Länder finanzieren die Ausbildung der Ärzte."
    },
    "answer": "B",
    "explanation": "Das Prinzip heißt duale Finanzierung. Die Länder zahlen Investitionen, etwa Gebäude und Großgeräte, und die Krankenkassen vergüten die laufenden Behandlungskosten über Entgelte.",
    "id": 366
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wer entscheidet in Mecklenburg-Vorpommern darüber, ob ein Krankenhaus als Plankrankenhaus in die Versorgung aufgenommen wird?",
    "options": {
      "A": "Die Ärztekammer nach Prüfung der Weiterbildungsermächtigungen der Chefärzte",
      "B": "Der Gemeinsame Bundesausschuss durch Beschluss einer bundesweiten Richtlinie",
      "C": "Die Kassenärztliche Vereinigung im Rahmen der ambulanten Bedarfsplanung",
      "D": "Die zuständige Landesbehörde per Feststellungsbescheid im Krankenhausplan"
    },
    "answer": "D",
    "explanation": "Die Krankenhausplanung ist Ländersache. Aufnahme in den Plan geschieht durch Bescheid der Landesbehörde. Der G-BA, die KV und die Ärztekammer haben dafür keine Zuständigkeit.",
    "id": 367
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Was ist ein zentrales Ziel der Krankenhausreform mit Leistungsgruppen und Vorhaltevergütung?",
    "options": {
      "A": "Krankenhäuser sollen mehr Fälle behandeln, damit die Fallpauschalen insgesamt steigen und die Vorhaltung entfällt.",
      "B": "Die Länder sollen die Planung abgeben, und der Bund legt die Standorte zentral fest.",
      "C": "Ein Teil der Vergütung soll für das Vorhalten von Strukturen gezahlt werden, gebunden an Qualitätsvorgaben je Leistungsgruppe.",
      "D": "Die Vergütung soll auf Tagessätze umgestellt werden, unabhängig vom Leistungsumfang."
    },
    "answer": "C",
    "explanation": "Leistungsgruppen koppeln die Leistungserbringung an Mindestanforderungen, und die Vorhaltevergütung entkoppelt einen Teil der Finanzierung von der Fallzahl. Fallpauschalen bleiben bestehen, die Planung bleibt bei den Ländern.",
    "id": 368
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Was kennzeichnet Hybrid-DRG nach dem Sozialgesetzbuch V?",
    "options": {
      "A": "Sie bezeichnen die Abrechnung von Privatpatienten im Krankenhaus mit der GOÄ.",
      "B": "Sie fassen mehrere DRG eines Falls zu einer Pauschale mit längerer Verweildauer zusammen.",
      "C": "Bestimmte Leistungen werden unabhängig davon, ob ambulant oder stationär erbracht, einheitlich vergütet.",
      "D": "Sie gelten für Hausärzte, die Patienten in ein Krankenhaus einweisen und mitbetreuen."
    },
    "answer": "C",
    "explanation": "Hybrid-DRG sollen die Vergütung gleichstellen, damit Leistungen dort erbracht werden, wo es medizinisch sinnvoll ist. Sie sind also eine sektorengleiche Vergütung für ausgewählte Leistungen.",
    "id": 369
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Eine Patientin mit seltener Erkrankung und schwerem Verlauf soll interdisziplinär ambulant behandelt werden. Welche Versorgungsform ist dafür vorgesehen?",
    "options": {
      "A": "Die hausarztzentrierte Versorgung mit verpflichtender Einschreibung in der Hausarztpraxis",
      "B": "Die Belegarztversorgung mit stationärer Betreuung durch den niedergelassenen Facharzt",
      "C": "Die Disease-Management-Programme, die für seltene Erkrankungen jeweils eigene Programme führen",
      "D": "Die ambulante spezialfachärztliche Versorgung (ASV) mit interdisziplinärem Team"
    },
    "answer": "D",
    "explanation": "Die ASV richtet sich an komplexe, schwer verlaufende oder seltene Erkrankungen und bündelt Expertise aus Krankenhaus und Praxis. Hausarztverträge und DMP decken diese Fälle nicht ab.",
    "id": 370
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wer hat in der Regel den Sicherstellungsauftrag für die ambulante vertragsärztliche Versorgung der gesetzlich Versicherten?",
    "options": {
      "A": "Die Kassenärztliche Vereinigung als Körperschaft des öffentlichen Rechts",
      "B": "Die Landesärztekammer als berufsständische Vertretung der Ärzte",
      "C": "Der GKV-Spitzenverband als Zusammenschluss der Krankenkassen",
      "D": "Das Gesundheitsamt des Landkreises im Rahmen des öffentlichen Gesundheitsdienstes"
    },
    "answer": "A",
    "explanation": "Die KV stellt die ambulante Versorgung sicher und verteilt die Gesamtvergütung. Die Ärztekammer ist für Berufs- und Weiterbildungsrecht zuständig.",
    "id": 371
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Welche Stelle erlässt Richtlinien, die für Ärzte, Krankenkassen und Krankenhäuser in der GKV rechtsverbindlich sind?",
    "options": {
      "A": "Die Arzneimittelkommission der deutschen Ärzteschaft",
      "B": "Das Institut für Qualität und Wirtschaftlichkeit im Gesundheitswesen",
      "C": "Der Gemeinsame Bundesausschuss (G-BA)",
      "D": "Die Bundesärztekammer durch ihre Musterberufsordnung"
    },
    "answer": "C",
    "explanation": "Der G-BA bestimmt, welche Leistungen die GKV übernimmt, und seine Richtlinien binden alle Beteiligten. Das IQWiG liefert Bewertungen, die Bundesärztekammer gibt Empfehlungen.",
    "id": 372
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Welche Rolle hat das IQWiG im System der GKV?",
    "options": {
      "A": "Es entscheidet verbindlich, welche Therapien von den Kassen erstattet werden.",
      "B": "Es überwacht die Zulassung von Arzneimitteln und sichert die Arzneimittelsicherheit.",
      "C": "Es bewertet Nutzen und Schaden wissenschaftlich, meist im Auftrag des G-BA.",
      "D": "Es führt die Qualitätsprüfungen in Praxen durch und verhängt Sanktionen."
    },
    "answer": "C",
    "explanation": "Das IQWiG ist eine wissenschaftliche Einrichtung und gibt Bewertungen ab. Entscheidungen über die Erstattung trifft der G-BA, die Zulassung ist Aufgabe von BfArM oder EMA.",
    "id": 373
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Bei welchen Eingriffen haben gesetzlich Versicherte Anspruch auf eine ärztliche Zweitmeinung?",
    "options": {
      "A": "Bei planbaren, mengenanfälligen Eingriffen laut G-BA-Richtlinie",
      "B": "Bei Eingriffen, die mit einer Vollnarkose durchgeführt werden",
      "C": "Bei Krebserkrankungen, sobald eine Operation empfohlen wird",
      "D": "Bei Eingriffen, deren Kosten voraussichtlich über 5.000 Euro liegen"
    },
    "answer": "A",
    "explanation": "Der Anspruch besteht für bestimmte planbare Eingriffe, bei denen eine Mengenausweitung vermutet wird. Der indikationsstellende Arzt muss auf den Anspruch hinweisen.",
    "id": 374
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Patient erreicht für einen Facharzttermin trotz mehrfacher Versuche keinen Termin. Was kann er nach dem Gesetz in Anspruch nehmen?",
    "options": {
      "A": "Eine Sonderregelung, nach der Kliniken Facharzttermine binnen einer Woche bereitstellen",
      "B": "Die Terminservicestelle der Kassenärztlichen Vereinigung, die einen Facharzttermin binnen vier Wochen vermitteln soll",
      "C": "Einen Anspruch auf Terminvergabe durch die Krankenkasse mit Kostenübernahme für Privatärzte",
      "D": "Die Ärztekammer, die dem Arzt einen Termin vorschreiben kann, sobald der Patient sich beschwert hat"
    },
    "answer": "B",
    "explanation": "Die Terminservicestellen der KV sind über die 116117 erreichbar und vermitteln Facharzttermine in der Regel innerhalb von vier Wochen. Ärztekammer und Kassen vergeben keine Termine.",
    "id": 375
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Welche Aussage zur Verordnung von Arzneimitteln und zum aut idem ist richtig?",
    "options": {
      "A": "Der Arzt muss auf dem Rezept das Präparat des Herstellers mit Rabattvertrag festlegen.",
      "B": "Der Apotheker darf bei gleichem Preis auch einen anderen Wirkstoff aus derselben Klasse abgeben.",
      "C": "Aut idem gilt für Privatrezepte, bei Kassenrezepten ist das Präparat verbindlich.",
      "D": "Ein wirkstoffgleiches Präparat darf abgegeben werden, außer der Arzt schließt es aus."
    },
    "answer": "D",
    "explanation": "Aut idem erlaubt die Substitution durch ein wirkstoffgleiches Präparat, oft nach Rabattvertrag. Das Kreuz auf dem Rezept schließt sie aus. Ein anderer Wirkstoff darf nicht abgegeben werden.",
    "id": 376
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein gesetzlich Versicherter mit schwerer Erkrankung soll ein Arzneimittel außerhalb der Zulassung erhalten. Welche Voraussetzung nennt die Rechtsprechung für die Kostenübernahme?",
    "options": {
      "A": "Eine Genehmigung der Ärztekammer und ein Gutachten des behandelnden Chefarztes",
      "B": "Schwere Erkrankung, keine Therapiealternative und begründete Erfolgsaussicht",
      "C": "Eine Zulassung des Wirkstoffs in mindestens einem anderen Land der Europäischen Union",
      "D": "Eine schriftliche Erklärung des Herstellers, dass er das Risiko der Anwendung übernimmt"
    },
    "answer": "B",
    "explanation": "Beim Off-Label-Use dürfen Kassen nach der Rechtsprechung nur zahlen, wenn die Erkrankung schwer ist, keine Alternative besteht und Aussicht auf Erfolg belegt ist. Eine Ärztekammergenehmigung gibt es nicht.",
    "id": 377
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wer begutachtet in der Regel den Pflegegrad nach einem Antrag bei der Pflegekasse?",
    "options": {
      "A": "Der Medizinische Dienst nach dem Grad der Selbständigkeit",
      "B": "Der Hausarzt, anhand der Diagnoseliste des letzten Quartals",
      "C": "Das Versorgungsamt, anhand des festgestellten Grades der Behinderung",
      "D": "Die Ärztekammer, anhand einer Stellungnahme des behandelnden Facharztes"
    },
    "answer": "A",
    "explanation": "Pflegegrade von 1 bis 5 werden nach dem Grad der Selbständigkeit in mehreren Modulen festgelegt. Die Begutachtung führt der Medizinische Dienst durch, nicht die Diagnose entscheidet.",
    "id": 378
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ab welchem Grad der Behinderung gilt ein Mensch als schwerbehindert?",
    "options": {
      "A": "Ab einem Grad der Behinderung von 50",
      "B": "Ab einem Grad der Behinderung von 30",
      "C": "Ab einem Grad der Behinderung von 70",
      "D": "Ab einem Grad der Behinderung von 100"
    },
    "answer": "A",
    "explanation": "Schwerbehindert ist, wer einen GdB von mindestens 50 hat. Bei 30 oder 40 ist eine Gleichstellung auf Antrag möglich. Die Feststellung trifft die Versorgungsverwaltung.",
    "id": 379
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Handwerker verletzt sich bei der Arbeit an der Hand. Wann muss er einem Durchgangsarzt vorgestellt werden?",
    "options": {
      "A": "Erst wenn die Arbeitsunfähigkeit länger als sechs Wochen anhält",
      "B": "Wenn eine Operation oder ein Krankenhausaufenthalt notwendig wird",
      "C": "Wenn die Arbeitsunfähigkeit über den Unfalltag hinaus dauert",
      "D": "Wenn der Arbeitgeber dies ausdrücklich schriftlich verlangt"
    },
    "answer": "C",
    "explanation": "Bei Arbeitsunfällen ist die Vorstellung beim Durchgangsarzt vorgesehen, wenn die Verletzung über den Unfalltag hinaus arbeitsunfähig macht oder die Behandlung voraussichtlich länger als eine Woche dauert. Die Kosten trägt dann der Unfallversicherungsträger, nicht die Krankenkasse.",
    "id": 380
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Arzt hat den begründeten Verdacht, dass die Lärmschwerhörigkeit seines Patienten durch den Beruf verursacht ist. Was ist zu tun?",
    "options": {
      "A": "Er erstattet eine Anzeige bei Verdacht auf Berufskrankheit an den Unfallversicherungsträger.",
      "B": "Er stellt einen Antrag auf Kur bei der Krankenkasse und wartet die Genehmigung ab.",
      "C": "Er informiert den Arbeitgeber, damit dieser den Fall dem Gesundheitsamt meldet.",
      "D": "Er dokumentiert den Verdacht in der Akte und meldet bei ausdrücklichem Wunsch des Patienten."
    },
    "answer": "A",
    "explanation": "Bei begründetem Verdacht auf eine Berufskrankheit besteht eine ärztliche Anzeigepflicht gegenüber dem Unfallversicherungsträger oder der zuständigen Behörde. Sie hängt nicht vom Wunsch des Patienten ab.",
    "id": 381
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein 54-jähriger Maurer mit Bandscheibenleiden ist erwerbsfähig, aber in seinem Beruf gefährdet. Welcher Träger ist für eine medizinische Rehabilitation vorrangig zuständig?",
    "options": {
      "A": "Die Krankenkasse, weil Rehabilitation eine Krankenbehandlung ist",
      "B": "Die Rentenversicherung, weil die Erwerbsfähigkeit gefährdet ist",
      "C": "Die Bundesagentur für Arbeit, weil Berufstätigkeit gefährdet ist",
      "D": "Die Pflegekasse, weil eine Pflegebedürftigkeit verhindert werden soll"
    },
    "answer": "B",
    "explanation": "Bei gefährdeter Erwerbsfähigkeit gilt der Grundsatz Reha vor Rente, und die Rentenversicherung ist Träger. Die Krankenkasse ist zuständig, wenn kein Bezug zur Erwerbsfähigkeit besteht.",
    "id": 382
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Nach einer Hüftgelenkoperation soll eine Anschlussrehabilitation erfolgen. Was gilt dafür üblicherweise?",
    "options": {
      "A": "Sie wird vom Hausarzt nach der Entlassung beantragt und beginnt nach Kostenzusage erst nach vier Wochen.",
      "B": "Sie wird vom Patienten bei der Pflegekasse beantragt und beginnt nach der Begutachtung.",
      "C": "Sie ist freiwillig und beginnt nach den Wünschen des Patienten ohne Fristvorgabe.",
      "D": "Sie wird vom Krankenhaus eingeleitet und soll in der Regel innerhalb von 14 Tagen nach der Entlassung beginnen."
    },
    "answer": "D",
    "explanation": "Eine Anschlussrehabilitation schließt eng an die Akutbehandlung an. Das Krankenhaus leitet sie ein, und sie soll in der Regel zeitnah, spätestens nach 14 Tagen, beginnen.",
    "id": 383
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Patient kommt am Montag und bittet, die Arbeitsunfähigkeit bereits für Donnerstag der Vorwoche zu bescheinigen. Was gilt?",
    "options": {
      "A": "Eine rückwirkende Bescheinigung ist für bis zu zwei Wochen erlaubt, wenn der Patient es versichert.",
      "B": "Eine rückwirkende Bescheinigung ist unzulässig, weil sie der Arbeitgeber feststellt.",
      "C": "Eine rückwirkende Bescheinigung ist zulässig, wenn die Krankenkasse nachträglich zustimmt.",
      "D": "Eine rückwirkende Bescheinigung ist nur ausnahmsweise und begründet bis zu drei Tage möglich."
    },
    "answer": "D",
    "explanation": "Nach der AU-Richtlinie ist eine Rückdatierung nur in begründeten Ausnahmefällen und höchstens drei Tage möglich. Weiter zurückliegende Zeiträume dürfen nicht bescheinigt werden.",
    "id": 384
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Eine gesetzlich Versicherte wünscht eine Ultraschalluntersuchung der Eierstöcke zur Früherkennung ohne Indikation. Was muss die Praxis beachten?",
    "options": {
      "A": "Es ist eine Individuelle Gesundheitsleistung, die vorab schriftlich vereinbart und nach GOÄ privat berechnet wird.",
      "B": "Es ist eine Kassenleistung, die über die Versichertenkarte im laufenden Quartal abgerechnet wird.",
      "C": "Es ist eine Leistung, die erst nach Genehmigung durch die Kassenärztliche Vereinigung möglich ist.",
      "D": "Es ist eine Leistung, die wegen des Verbots privater Zusatzleistungen abgelehnt werden muss."
    },
    "answer": "A",
    "explanation": "Individuelle Gesundheitsleistungen sind keine GKV-Leistungen. Der Patient muss über die Kosten informiert werden und vor der Leistung schriftlich zustimmen. Die Abrechnung folgt der GOÄ.",
    "id": 385
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wofür steht der Einheitliche Bewertungsmaßstab (EBM)?",
    "options": {
      "A": "Er regelt die privatärztliche Abrechnung und gibt Steigerungsfaktoren für Ärzte vor.",
      "B": "Er bestimmt die Fallpauschalen im Krankenhaus und die Zuschläge für die Verweildauer in den Fachabteilungen.",
      "C": "Er enthält die Weiterbildungsinhalte der Fachgebiete und deren Mindestzahlen.",
      "D": "Er legt fest, welche ambulanten ärztlichen Leistungen die GKV vergütet und wie sie in Punkten bewertet werden."
    },
    "answer": "D",
    "explanation": "Der EBM ist das Verzeichnis der abrechenbaren ambulanten Leistungen in der GKV. Die GOÄ gilt privat, die Fallpauschalen im Krankenhaus, und Weiterbildungsinhalte stehen in der Weiterbildungsordnung.",
    "id": 386
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Eine Praxis überschreitet über mehrere Quartale auffällig die Verordnungskosten ihrer Fachgruppe. Was kann nach einer Wirtschaftlichkeitsprüfung folgen?",
    "options": {
      "A": "Die Ärztekammer entzieht sofort die Approbation wegen unwirtschaftlicher Behandlung und meldet dies der Kasse.",
      "B": "Die Prüfungsstelle kann einen Regress festsetzen, also eine Rückforderung unwirtschaftlicher Verordnungskosten.",
      "C": "Das Gesundheitsamt verhängt ein Bußgeld und untersagt die weitere Verordnung.",
      "D": "Die Krankenkasse kündigt dem Patientenkreis der Praxis die Versicherungsverträge."
    },
    "answer": "B",
    "explanation": "Die Wirtschaftlichkeitsprüfung wird von Prüfungsstellen durchgeführt und kann zur Honorarkürzung oder zum Verordnungsregress führen. Die Approbation hängt nicht davon ab.",
    "id": 387
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Was gilt für die elektronische Patientenakte (ePA für alle) bei gesetzlich Versicherten?",
    "options": {
      "A": "Sie wird auf ausdrücklichen schriftlichen Antrag des Versicherten bei der Krankenkasse angelegt und befüllt.",
      "B": "Sie wird angelegt, sofern der Versicherte nicht widerspricht, und Praxen und Kliniken befüllen sie mit Behandlungsdaten.",
      "C": "Sie wird zentral von der Ärztekammer geführt und dient dem Berufsrecht.",
      "D": "Sie ist freiwillig für Versicherte, aber für privat Versicherte zugänglich."
    },
    "answer": "B",
    "explanation": "Die ePA für alle folgt dem Opt-out-Prinzip. Versicherte können widersprechen, und Leistungserbringer tragen relevante Daten ein. Sie ist keine Einrichtung der Ärztekammer.",
    "id": 388
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wie löst ein gesetzlich Versicherter ein E-Rezept in der Apotheke ein?",
    "options": {
      "A": "Mit einem vom Arzt unterschriebenen Papierformular in dreifacher Ausfertigung für die Apotheke",
      "B": "Mit der elektronischen Gesundheitskarte, über die App der Gematik oder mit einem Ausdruck des Rezepttokens",
      "C": "Über die Praxis, die das Rezept direkt an die Apotheke per Fax übermittelt",
      "D": "Nach vorheriger Genehmigung durch die Krankenkasse über ein Online-Portal"
    },
    "answer": "B",
    "explanation": "E-Rezepte liegen in der Telematikinfrastruktur. Der Patient greift mit der Gesundheitskarte, der App oder einem Tokenausdruck darauf zu. Papier und Fax sind nicht der Regelweg.",
    "id": 389
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Versicherter schreibt sich in die hausarztzentrierte Versorgung ein. Was gilt dafür?",
    "options": {
      "A": "Er darf jederzeit ohne Frist zum Facharzt gehen, ohne Überweisung.",
      "B": "Er verpflichtet sich meist für ein Jahr, zuerst den Hausarzt aufzusuchen.",
      "C": "Er verliert den Anspruch auf Notfallbehandlung außerhalb der Praxiszeiten.",
      "D": "Er muss die Kosten für Facharztbesuche selbst tragen und bekommt sie später erstattet."
    },
    "answer": "B",
    "explanation": "Die hausarztzentrierte Versorgung ist freiwillig, bindet den Versicherten aber für mindestens ein Jahr an den Hausarzt als ersten Ansprechpartner. Notfälle bleiben davon unberührt.",
    "id": 390
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Was ist ein Merkmal strukturierter Behandlungsprogramme (DMP)?",
    "options": {
      "A": "Die Einschreibung des Patienten, eine standardisierte Dokumentation und leitliniengestützte Behandlungsziele bei einer chronischen Erkrankung",
      "B": "Die Behandlung wird im Krankenhaus durchgeführt und über Fallpauschalen vergütet, die Dokumentation erfolgt in der Klinik.",
      "C": "Die Teilnahme ist für Versicherte ab dem 50. Lebensjahr verpflichtend.",
      "D": "Die Programme gelten für akute Erkrankungen und ersetzen die Hausarztversorgung."
    },
    "answer": "A",
    "explanation": "DMP sind für Erkrankungen wie Diabetes, KHK, Asthma, COPD oder Brustkrebs definiert und beruhen auf Einschreibung, Dokumentation und Qualitätszielen. Sie sind freiwillig und ambulant geprägt.",
    "id": 391
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wer entscheidet über die Zulassung eines Vertragsarztes in einem Planungsbereich mit Zulassungsbeschränkung?",
    "options": {
      "A": "Die Ärztekammer nach Prüfung der Weiterbildungsurkunden",
      "B": "Das Gesundheitsamt anhand der Einwohnerzahl des Landkreises",
      "C": "Die Krankenkasse mit dem höchsten Marktanteil in der Region",
      "D": "Der Zulassungsausschuss aus Ärzten und Krankenkassen"
    },
    "answer": "D",
    "explanation": "Die Bedarfsplanung ist Aufgabe von KV und Kassen. Zulassungen erteilt der paritätisch besetzte Zulassungsausschuss. Die Ärztekammer erteilt die Facharztanerkennung, nicht die Kassenzulassung.",
    "id": 392
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Chefarzt soll für ein seltenes Verfahren ambulante Patienten der GKV behandeln, weil im Planungsbereich niemand dies anbietet. Was ist dafür nötig?",
    "options": {
      "A": "Eine Weiterbildungsbefugnis der Ärztekammer in diesem Gebiet",
      "B": "Eine allgemeine Zustimmung des Krankenhausträgers im Dienstvertrag",
      "C": "Eine persönliche Ermächtigung durch den Zulassungsausschuss",
      "D": "Eine Genehmigung des Gesundheitsamts für ambulante Operationen"
    },
    "answer": "C",
    "explanation": "Krankenhausärzte können bei Versorgungslücken ermächtigt werden, an der ambulanten Versorgung teilzunehmen. Das entscheidet der Zulassungsausschuss, nicht Kammer oder Klinikträger.",
    "id": 393
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wie lange darf eine vorstationäre Behandlung im Krankenhaus nach dem Gesetz in der Regel dauern?",
    "options": {
      "A": "Bis zu sieben Behandlungstage innerhalb von 14 Tagen vor der stationären Aufnahme",
      "B": "Bis zu drei Behandlungstage innerhalb von fünf Tagen vor der Aufnahme",
      "C": "Bis zu zehn Behandlungstage innerhalb von 30 Tagen vor der stationären Aufnahme",
      "D": "Bis zu einem Behandlungstag innerhalb von 48 Stunden vor der stationären Aufnahme"
    },
    "answer": "B",
    "explanation": "Vorstationär sind höchstens drei Behandlungstage innerhalb von fünf Tagen vorgesehen. Nachstationär sind es bis zu sieben Behandlungstage innerhalb von 14 Tagen nach der Entlassung.",
    "id": 394
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wofür ist die spezialisierte ambulante Palliativversorgung (SAPV) vorgesehen?",
    "options": {
      "A": "Für Patienten über 80 Jahre, die zu Hause gepflegt werden",
      "B": "Für Patienten in der Rehabilitation, die ein Palliativteam bei der Kassenärztlichen Vereinigung anfordern",
      "C": "Für Patienten mit nicht heilbarer, fortschreitender Erkrankung, begrenzter Lebenserwartung und komplexem Symptomgeschehen",
      "D": "Für Kinder mit akuten Infekten, die ambulant überwacht werden sollen"
    },
    "answer": "C",
    "explanation": "Die SAPV ergänzt die allgemeine Palliativversorgung bei komplexen Symptomen. Sie wird ärztlich verordnet und gilt nicht pauschal nach Alter oder Wohnort.",
    "id": 395
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Fahrten zur ambulanten Dialyse oder Chemotherapie gelten bei gesetzlich Versicherten wie?",
    "options": {
      "A": "Sie sind meist ohne Genehmigung möglich, bei ärztlicher Verordnung.",
      "B": "Sie benötigen eine Genehmigung der Ärztekammer vor Antritt der Fahrt.",
      "C": "Sie sind bei Pflegegrad 5 erstattungsfähig.",
      "D": "Sie sind Privatleistung und werden von der Kasse nicht bezahlt."
    },
    "answer": "A",
    "explanation": "Nach der Krankentransport-Richtlinie sind Fahrten zu bestimmten Behandlungsserien, etwa Dialyse, Chemotherapie und Strahlentherapie, in der Regel genehmigungsfrei. Es braucht eine ärztliche Verordnung.",
    "id": 396
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Die Krankenkasse zweifelt die Arbeitsunfähigkeit eines Versicherten an. Welche Möglichkeit hat sie?",
    "options": {
      "A": "Sie kann eine gutachtliche Stellungnahme des Medizinischen Dienstes einholen.",
      "B": "Sie kann die Arbeitsunfähigkeit selbst aufheben und den Versicherten zur Arbeit verpflichten.",
      "C": "Sie kann den ausstellenden Arzt bei der Ärztekammer einen Berufsverstoß anzeigen lassen.",
      "D": "Sie kann vom Arbeitgeber verlangen, die Entgeltfortzahlung zu stoppen."
    },
    "answer": "A",
    "explanation": "Bei Zweifeln an der Arbeitsunfähigkeit ist die Beauftragung des Medizinischen Dienstes vorgesehen. Er gibt eine Einschätzung ab, die Kasse hebt die Arbeitsunfähigkeit nicht selbst auf.",
    "id": 397
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Wie wird ein Hilfsmittel wie ein Rollator in der GKV in der Regel zugänglich gemacht?",
    "options": {
      "A": "Über eine ärztliche Verordnung und ein Produkt aus dem Hilfsmittelverzeichnis",
      "B": "Über den Kauf im Sanitätshaus, den die Kasse zu hundert Prozent erstattet",
      "C": "Über eine Verordnung des Pflegedienstes, die ohne ärztliche Unterschrift gültig ist",
      "D": "Über eine Bestellung beim Hersteller, bei der der Arzt den Preis frei verhandelt"
    },
    "answer": "A",
    "explanation": "Hilfsmittel werden ärztlich verordnet, müssen im Hilfsmittelverzeichnis oder entsprechend begründet sein und werden von der Kasse bewilligt. Zuzahlungen und Festbeträge können bestehen.",
    "id": 398
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Ein Privatpatient wird stationär mit Wahlleistung Chefarztbehandlung aufgenommen. Was ist richtig?",
    "options": {
      "A": "Die Wahlleistung gilt mit der Aufnahme als vereinbart, weil der Versicherungsstatus bekannt ist.",
      "B": "Die Wahlleistung wird erst nach der Entlassung durch die Krankenkasse bestätigt.",
      "C": "Die Wahlleistung ist bei Privatpatienten verpflichtend und ohne Unterschrift gültig.",
      "D": "Sie wird vor der Behandlung schriftlich vereinbart, mit Information über die Entgelte."
    },
    "answer": "D",
    "explanation": "Wahlleistungen im Krankenhaus bedürfen einer schriftlichen Vereinbarung vor der Leistung und einer Information über die Entgelte. Die Aufnahme allein ersetzt dies nicht.",
    "id": 399
  },
  {
    "domain": "abrechnung_versorgung",
    "question": "Eine Notaufnahme eines Plankrankenhauses behandelt einen gesetzlich Versicherten am Wochenende wegen einer leichten Erkrankung. Welche Einrichtung der ambulanten Notfallversorgung ist hierfür vorgesehen?",
    "options": {
      "A": "Der Rettungsdienst, erreichbar unter der Rufnummer 112 ohne ärztliche Triage",
      "B": "Das Gesundheitsamt, das am Wochenende Notfallsprechstunden anbietet",
      "C": "Der ärztliche Bereitschaftsdienst der KV unter der Rufnummer 116117",
      "D": "Die Ärztekammer, die einen Notdienst aus Mitgliedern bildet"
    },
    "answer": "C",
    "explanation": "Der ärztliche Bereitschaftsdienst der KV deckt die ambulante Versorgung außerhalb der Sprechzeiten ab. Der Rettungsdienst unter 112 ist für lebensbedrohliche Situationen gedacht.",
    "id": 400
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Auf einer Station wird festgestellt, dass Heparinperfusoren häufig falsch programmiert werden. Das Team beschließt eine Änderung, setzt sie um, misst nach drei Monaten die Fehlerrate und passt das Vorgehen an. Welchem Modell folgt dies?",
    "options": {
      "A": "Dem PDCA-Zyklus aus Planen, Umsetzen, Überprüfen und Anpassen im kontinuierlichen Verbesserungsprozess.",
      "B": "Dem Pareto-Prinzip, bei dem etwa ein Fünftel der Ursachen für vier Fünftel der Fehler verantwortlich gemacht wird.",
      "C": "Dem Delphi-Verfahren, bei dem Experten anonym und in mehreren Runden einen Konsens zu einer Frage suchen.",
      "D": "Dem Eisenhower-Prinzip, bei dem Aufgaben nach Dringlichkeit und Wichtigkeit in vier Felder eingeteilt werden."
    },
    "answer": "A",
    "explanation": "PDCA steht für Plan, Do, Check, Act. Der Kreislauf aus Planung, Umsetzung, Überprüfung und Anpassung ist das Grundmodell kontinuierlicher Verbesserung.",
    "id": 401
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Aussage beschreibt eine positive Fehlerkultur (Just Culture) am besten?",
    "options": {
      "A": "Fehler werden dem Verursacher in der nächsten Dienstbesprechung vorgehalten, damit er daraus lernt.",
      "B": "Fehler werden offen gemeldet und systemisch analysiert, grobe Fahrlässigkeit wird abgegrenzt.",
      "C": "Fehler werden nicht dokumentiert, damit die Motivation im Team nicht durch Rückblicke belastet wird.",
      "D": "Fehler werden von der Leitung gesammelt und bei Wiederholung durch dieselbe Person thematisiert."
    },
    "answer": "B",
    "explanation": "Eine Just Culture fördert Meldungen und sucht Ursachen im System. Sie unterscheidet zwischen Irrtum, riskantem Verhalten und grober Fahrlässigkeit.",
    "id": 402
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Ein Pfleger meldet anonym im CIRS, dass zwei Patientinnen mit ähnlichem Nachnamen fast die Medikation vertauscht bekamen. Wie ist dieser Vorfall einzuordnen?",
    "options": {
      "A": "Als Never Event, weil Verwechslungen von Patienten in der Regel mit dem Tod enden.",
      "B": "Als Behandlungsfehler im haftungsrechtlichen Sinn, der der Berufshaftpflichtversicherung zu melden ist.",
      "C": "Als Beinahe-Schaden, bei dem der Fehler rechtzeitig bemerkt wurde und kein Patient zu Schaden kam.",
      "D": "Als Sentinel Event, das eine externe Untersuchung durch die Aufsichtsbehörde nach sich zieht."
    },
    "answer": "C",
    "explanation": "Ein Beinahe-Schaden ist ein Ereignis, das zu einem Schaden hätte führen können, aber abgefangen wurde. CIRS sammelt solche Meldungen zum Lernen.",
    "id": 403
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Eigenschaft zeichnet ein gut funktionierendes Berichtssystem für kritische Ereignisse (CIRS) aus?",
    "options": {
      "A": "Meldungen sind freiwillig, anonymisierbar und sanktionsfrei, und die Auswertung führt zu sichtbaren Verbesserungen.",
      "B": "Meldungen werden mit Namen versehen, damit Verursacher zügig zur Rechenschaft gezogen werden können.",
      "C": "Meldungen sind verpflichtend mit Frist, damit die Leitung die Verantwortlichen schneller ermitteln kann.",
      "D": "Meldungen werden vom Qualitätsbeauftragten verfasst, damit die Fachsprache einheitlich bleibt."
    },
    "answer": "A",
    "explanation": "Anonymität und Straffreiheit senken die Hemmschwelle. Nur wenn Meldungen sichtbare Folgen haben, wird das System dauerhaft genutzt.",
    "id": 404
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "In einer Morbiditäts- und Mortalitätskonferenz (M&M) wird ein Todesfall nach einer Operation besprochen. Was ist das wichtigste Ziel?",
    "options": {
      "A": "Die verantwortliche Person herauszufinden und disziplinarische Schritte vorzubereiten.",
      "B": "Das Ereignis aus der Dokumentation zu entfernen, damit es nicht in der Qualitätsstatistik erscheint.",
      "C": "Systematisch zu klären, welche vermeidbaren Faktoren zum Verlauf beitrugen, und Verbesserungen daraus abzuleiten.",
      "D": "Die Haftungsfrage zu klären, damit die Versicherung ohne weitere Prüfung eintreten kann."
    },
    "answer": "C",
    "explanation": "M&M-Konferenzen dienen dem gemeinsamen Lernen. Es geht um Ursachen und Prävention, nicht um Schuldzuweisung.",
    "id": 405
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Die WHO-Checkliste für sichere Chirurgie gliedert sich in drei Phasen. Welche Reihenfolge ist richtig?",
    "options": {
      "A": "Time-out vor der Narkoseeinleitung, Sign-in vor dem Hautschnitt, Sign-out nach der Verlegung auf Station.",
      "B": "Sign-in im Operationssaal nach dem Hautschnitt, Time-out nach der Naht, Sign-out nach der Entlassung.",
      "C": "Sign-in vor der Narkoseeinleitung, Team-Time-out vor dem Hautschnitt, Sign-out vor dem Verlassen des Operationssaals.",
      "D": "Sign-out vor der Narkoseeinleitung, Time-out während der Naht, Sign-in nach Abschluss der Operation."
    },
    "answer": "C",
    "explanation": "Die Checkliste hat drei Pausen: Sign-in vor der Einleitung, Time-out vor dem Schnitt und Sign-out vor dem Verlassen des Saals.",
    "id": 406
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Was gehört zum Team-Time-out unmittelbar vor dem Hautschnitt?",
    "options": {
      "A": "Der Operateur bestätigt leise den Eingriff, die übrigen Teammitglieder bereiten das Instrumentarium vor.",
      "B": "Alle Teammitglieder bestätigen laut Patient, Eingriff, Seite und die rechtzeitige Antibiotikaprophylaxe.",
      "C": "Das Team zählt Tücher und Nadeln und bestätigt die ordnungsgemäße Beschriftung der Präparate.",
      "D": "Die Anästhesie bestätigt die Narkosetiefe, der Eingriff wird erst danach den anderen mitgeteilt."
    },
    "answer": "B",
    "explanation": "Im Time-out werden Identität, Eingriff, Seite und Prophylaxe gemeinsam geprüft. Zählung und Präparatebeschriftung gehören zum Sign-out.",
    "id": 407
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Maßnahme gehört zum Sign-out der WHO-Checkliste?",
    "options": {
      "A": "Die erste Händedesinfektion des Teams und die Überprüfung der Lagerung des Patienten.",
      "B": "Die Zählung von Instrumenten, Tupfern und Nadeln sowie die Kontrolle der Beschriftung der Präparate.",
      "C": "Die Frage nach Allergien und die Kontrolle der Einwilligung des Patienten.",
      "D": "Die Vorstellung aller Teammitglieder mit Namen und Funktion vor dem Hautschnitt."
    },
    "answer": "B",
    "explanation": "Das Sign-out schließt den Eingriff ab. Es umfasst Zählkontrolle, Präparatebeschriftung und Hinweise für die weitere Behandlung.",
    "id": 408
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Was kennzeichnet ein Never Event im Sinne der Patientensicherheit?",
    "options": {
      "A": "Ein schweres, vermeidbares Ereignis wie ein vergessener Fremdkörper oder Seitenverwechslung.",
      "B": "Ein Ereignis, das statistisch selten auftritt, etwa eine seltene allergische Reaktion nach Medikamentengabe.",
      "C": "Ein Ereignis, das keine Folgen für den Patienten hatte und deshalb nicht dokumentiert werden muss.",
      "D": "Ein Ereignis, das von der Aufsichtsbehörde als meldepflichtiger Behandlungsfehler gewertet wird."
    },
    "answer": "A",
    "explanation": "Never Events sind schwere, durch bekannte Sicherheitsmaßnahmen vermeidbare Ereignisse. Seltenheit allein macht ein Ereignis nicht dazu.",
    "id": 409
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Eine Risikomatrix bewertet ein Risiko mit Eintrittswahrscheinlichkeit 3 (von 5) und Schweregrad 4 (von 5), multiplikativ. Welcher Wert ergibt sich?",
    "options": {
      "A": "12, das Risiko liegt damit im mittleren bis hohen Bereich und erfordert eine Maßnahmenplanung.",
      "B": "7, weil beide Werte addiert werden, das Risiko ist dadurch eher gering einzuschätzen.",
      "C": "9, weil der Mittelwert beider Skalen betrachtet wird, das Risiko gilt als akzeptabel.",
      "D": "20, weil der Schweregrad mit der maximalen Skala multipliziert wird, das Risiko ist kritisch."
    },
    "answer": "A",
    "explanation": "3 mal 4 ergibt 12. Je höher der Wert, desto dringlicher sind Maßnahmen. Addition oder Mittelwerte sind keine übliche Bewertung.",
    "id": 410
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "In der FMEA ergibt sich die Risikoprioritätszahl (RPZ) aus welchen Faktoren?",
    "options": {
      "A": "Aus dem Produkt von Bedeutung, Auftretens- und Entdeckungswahrscheinlichkeit.",
      "B": "Aus der Summe von Anzahl der Mitarbeiter, Fehlerzahl und Kosten der Behandlung.",
      "C": "Aus dem Produkt von Verweildauer, Alter des Patienten und Anzahl der Nebendiagnosen.",
      "D": "Aus dem Quotienten von Fehlerzahl und Patientenzahl im Beobachtungszeitraum."
    },
    "answer": "A",
    "explanation": "Die RPZ bewertet Bedeutung, Auftreten und Entdeckbarkeit eines potenziellen Fehlers. Damit werden Maßnahmen priorisiert.",
    "id": 411
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Für einen Fehlermodus gelten Bedeutung 8, Auftretenswahrscheinlichkeit 4 und Entdeckungswahrscheinlichkeit 3. Wie hoch ist die Risikoprioritätszahl?",
    "options": {
      "A": "15, nach Addition der drei Bewertungen.",
      "B": "96, nach Multiplikation der drei Bewertungen.",
      "C": "32, nach Multiplikation von Bedeutung und Auftreten ohne Entdeckung.",
      "D": "24, nach Multiplikation von Auftreten und Entdeckung ohne Bedeutung."
    },
    "answer": "B",
    "explanation": "8 mal 4 mal 3 ergibt 96. Die drei Faktoren werden multipliziert, nicht addiert.",
    "id": 412
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Ein Krankenhaus ist nach DIN EN ISO 9001 zertifiziert. Was bedeutet das?",
    "options": {
      "A": "Es erzielt bei allen Behandlungen bessere Ergebnisse als nicht zertifizierte Häuser.",
      "B": "Es besitzt ein dokumentiertes Qualitätsmanagementsystem mit regelmäßigen Audits.",
      "C": "Es ist staatlich als Maximalversorger zugelassen und wird von der Kammer überwacht.",
      "D": "Es hat nachgewiesen, dass keine unerwünschten Ereignisse in den letzten zwölf Monaten auftraten."
    },
    "answer": "B",
    "explanation": "Die Zertifizierung bestätigt ein funktionierendes Managementsystem, nicht automatisch bessere klinische Ergebnisse.",
    "id": 413
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Aussage zur Donabedian-Systematik der Qualität trifft zu?",
    "options": {
      "A": "Sie unterscheidet Struktur-, Prozess- und Ergebnisqualität.",
      "B": "Sie unterscheidet Patienten-, Ärzte- und Pflegequalität, jeweils getrennt nach Fachgebiet.",
      "C": "Sie unterscheidet Bundes-, Landes- und Kommunalqualität nach der Trägerschaft des Hauses.",
      "D": "Sie unterscheidet Vor-, Haupt- und Nachqualität nach dem zeitlichen Verlauf der Behandlung."
    },
    "answer": "A",
    "explanation": "Donabedian beschreibt drei Ebenen: Struktur, Prozess und Ergebnis. Die Komplikationsrate gehört zur Ergebnisqualität.",
    "id": 414
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Maßnahme dient der sicheren Patientenidentifikation vor einer Bluttransfusion?",
    "options": {
      "A": "Die Frage \"Sind Sie Herr Müller?\", die der Patient mit Ja oder Nein beantwortet.",
      "B": "Der Abgleich des Bettnamens an der Zimmertür mit der Patientenakte auf dem Stationscomputer.",
      "C": "Offene Frage nach Namen und Geburtsdatum, Armbandabgleich und Zweitkontrolle.",
      "D": "Die Zuordnung durch das Pflegepersonal nach der Anzahl der Betten im Zimmer."
    },
    "answer": "C",
    "explanation": "Offene Fragen verhindern, dass eine falsche Bestätigung unbemerkt bleibt. Armband, Begleitschein und das Vier-Augen-Prinzip schaffen zusätzliche Sicherheit.",
    "id": 415
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Worin besteht das Problem bei einer Aussage wie \"Herr Meier, Sie sind doch Herr Meier?\" bei der Identitätskontrolle?",
    "options": {
      "A": "Die Frage ist zu persönlich und verletzt die Schweigepflicht gegenüber Mitpatienten.",
      "B": "Suggestivfragen werden oft reflexhaft bejaht, offene Fragen sind sicherer.",
      "C": "Die Frage ist rechtlich unzulässig, weil der Arzt die Identität feststellen darf.",
      "D": "Die Frage ist zu kurz, daher ist eine ausführliche schriftliche Bestätigung nötig."
    },
    "answer": "B",
    "explanation": "Geschlossene Suggestivfragen verleiten zu einem reflexhaften Ja. Eine offene Frage nach dem Namen ist robuster.",
    "id": 416
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Was beschreibt SBAR in der ärztlichen Kommunikation?",
    "options": {
      "A": "Ein Schema zur Bewertung von Schmerz aus Schwere, Beginn, Ausstrahlung und Reaktion.",
      "B": "Ein Schema zur Triage in der Notaufnahme aus Sichtung, Behandlung, Abklärung und Rückmeldung.",
      "C": "Ein Schema zur Fehleranalyse aus Symptom, Behandlung, Abweichung und Risiko.",
      "D": "Ein strukturiertes Übergabeschema aus Situation, Hintergrund, Beurteilung und Empfehlung."
    },
    "answer": "D",
    "explanation": "SBAR steht für Situation, Background, Assessment, Recommendation. Es strukturiert vor allem Telefonate und Übergaben.",
    "id": 417
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Eine Assistenzärztin ruft nachts den Oberarzt an: \"Herr K., 72, Bett 12, seit 20 Minuten Brustschmerz, RR 90/50. Ich vermute ACS und bitte um Ihr sofortiges Kommen.\" Welche SBAR-Elemente enthält der Anruf?",
    "options": {
      "A": "Alle vier Elemente sind enthalten, es fehlt lediglich die Anrede.",
      "B": "Die Situation ist enthalten, Beurteilung und Empfehlung fehlen.",
      "C": "Hintergrund und Empfehlung sind enthalten, Situation und Beurteilung fehlen.",
      "D": "Situation, Beurteilung und Empfehlung sind da, der Hintergrund fehlt."
    },
    "answer": "D",
    "explanation": "Der Anruf nennt die Lage, eine Einschätzung und eine Bitte. Vorerkrankungen, Medikation und Verlauf als Hintergrund fehlen.",
    "id": 418
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "An der Schnittstelle zwischen Notaufnahme und Station geht eine Allergieinformation verloren. Welche Maßnahme senkt dieses Risiko am wirksamsten?",
    "options": {
      "A": "Eine Erhöhung der Anzahl der Patienten, die ein Arzt gleichzeitig übernehmen darf.",
      "B": "Eine mündliche Übergabe auf dem Flur, damit sie möglichst kurz bleibt.",
      "C": "Eine standardisierte Übergabe mit schriftlicher Checkliste und Rückbestätigung des Empfängers.",
      "D": "Eine Entscheidung der Stationsleitung, welche Informationen weitergegeben werden dürfen."
    },
    "answer": "C",
    "explanation": "Standardisierung und Read-back verringern Informationsverluste an Schnittstellen. Mündliche Kurzübergaben ohne Struktur sind fehleranfällig.",
    "id": 419
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Was beschreibt das Schweizer-Käse-Modell von Reason?",
    "options": {
      "A": "Ein Ereignis entsteht, wenn eine einzelne Person eine einzige Regel verletzt.",
      "B": "Ein Ereignis entsteht, wenn Lücken mehrerer Sicherheitsbarrieren gleichzeitig zusammentreffen.",
      "C": "Ein Ereignis entsteht, wenn Patienten ihre Medikation nicht einnehmen.",
      "D": "Ein Ereignis entsteht, wenn die Behandlung länger dauert als die Dokumentationsfrist."
    },
    "answer": "B",
    "explanation": "Jede Barriere hat Lücken. Schaden entsteht, wenn sich diese Lücken aufeinander ausrichten. Das System, nicht der Einzelne, ist Ansatzpunkt.",
    "id": 420
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Die Pflegekraft verwechselt trotz Wissen um die Regel zwei Ampullen, weil beide fast gleich aussehen. In der Fehlertypologie von Reason handelt es sich am ehesten um:",
    "options": {
      "A": "Einen Regelverstoß aus Überzeugung, weil die Pflegekraft die Regel bewusst missachtet.",
      "B": "Einen Slip, also eine Fehlhandlung trotz richtiger Absicht.",
      "C": "Einen Planungsfehler (Mistake), weil der Plan selbst auf einem falschen Wissen beruhte.",
      "D": "Einen latenten Fehler der Leitung, der im Handeln der Pflegekraft nicht erkennbar ist."
    },
    "answer": "B",
    "explanation": "Ein Slip ist ein Fehler in der Ausführung bei richtiger Absicht. Ähnliche Verpackungen sind ein klassischer Auslöser, Look-alike-sound-alike-Maßnahmen helfen.",
    "id": 421
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Ein Klinikträger führt eine Kennzeichnung ein, die ähnlich aussehende Medikamente getrennt lagert und mit Warnhinweisen versieht. Welche Strategie verfolgt das Haus damit?",
    "options": {
      "A": "Es verschiebt die Verantwortung an die Mitarbeitenden, die nun Fehler persönlich verantworten.",
      "B": "Es dokumentiert Fehler nachträglich, damit sie in der Statistik nicht mehr auftreten.",
      "C": "Es beseitigt eine latente Fehlerquelle im System, statt auf Aufmerksamkeit zu bauen.",
      "D": "Es ersetzt die ärztliche Aufklärung durch automatische Warnhinweise."
    },
    "answer": "C",
    "explanation": "Systemische Maßnahmen wie Trennung und Kennzeichnung reduzieren die Wahrscheinlichkeit von Verwechslungen unabhängig von individueller Aufmerksamkeit.",
    "id": 422
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Was ist mit dem Begriff Second Victim gemeint?",
    "options": {
      "A": "Ein zweiter Patient, der durch denselben Fehler geschädigt wurde.",
      "B": "Ein Angehöriger, der zusätzlich zum Patienten Entschädigung beanspruchen kann.",
      "C": "Mitarbeitende, die nach einem schweren Zwischenfall selbst belastet sind.",
      "D": "Eine Pflegekraft, die als Zweite einen Fehler entdeckt und meldet."
    },
    "answer": "C",
    "explanation": "Beteiligte Behandelnde leiden oft unter Schuldgefühlen und Angst. Kollegiale Unterstützungsangebote sind Teil einer guten Sicherheitskultur.",
    "id": 423
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche gesetzliche Pflicht besteht nach dem Bürgerlichen Gesetzbuch (§ 630c Abs. 2), wenn ein Behandlungsfehler offensichtlich wird?",
    "options": {
      "A": "Der Behandelnde muss auf Nachfrage oder zur Gefahrenabwehr über erkennbare Umstände informieren.",
      "B": "Der Behandelnde hat den Fehler binnen 24 Stunden der Staatsanwaltschaft zu melden.",
      "C": "Der Behandelnde hat den Fehler zu verschweigen, sofern der Patient nicht ausdrücklich Schadensersatz fordert.",
      "D": "Der Behandelnde hat den Fehler dem Haftpflichtversicherer, nicht dem Patienten, mitzuteilen."
    },
    "answer": "A",
    "explanation": "§ 630c Abs. 2 BGB verpflichtet zur Information über erkennbare Behandlungsfehler. Offene Kommunikation ist ethisch und rechtlich geboten.",
    "id": 424
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Aussage zu einem Root-Cause-Analysis-Verfahren nach einem schweren Zwischenfall ist richtig?",
    "options": {
      "A": "Sie fragt wiederholt nach dem Warum, um systemische Ursachen zu finden.",
      "B": "Sie endet mit der Benennung der Person, die den letzten Handgriff ausgeführt hat.",
      "C": "Sie wird von der Rechtsabteilung durchgeführt, damit Aussagen nicht verwertet werden können.",
      "D": "Sie entfällt, wenn der Patient keinen bleibenden Schaden erlitten hat."
    },
    "answer": "A",
    "explanation": "Die Ursachenanalyse sucht systemische Faktoren und nicht den Schuldigen. Sie kann auch nach Beinahe-Schäden sinnvoll sein.",
    "id": 425
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Ein Ishikawa-Diagramm wird im Qualitätszirkel erstellt. Wozu dient es?",
    "options": {
      "A": "Es stellt den Zusammenhang zwischen zwei Messgrößen als Punktewolke mit Regressionsgerade dar.",
      "B": "Es ordnet mögliche Ursachen eines Problems nach Kategorien wie Mensch, Organisation, Technik und Material.",
      "C": "Es zeigt die zeitliche Abfolge von Behandlungsschritten als Balkenplan.",
      "D": "Es listet die Kosten einzelner Maßnahmen nach ihrer Häufigkeit."
    },
    "answer": "B",
    "explanation": "Das Fischgrätendiagramm sammelt mögliche Ursachen systematisch. Es ist ein klassisches Werkzeug der Ursachenanalyse.",
    "id": 426
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Auf der Intensivstation traten im letzten Quartal 6 Katheter-assoziierte Infektionen bei 2.000 Katheter-Tagen auf. Wie hoch ist die Rate je 1.000 Katheter-Tage?",
    "options": {
      "A": "0,3 Infektionen je 1.000 Katheter-Tage.",
      "B": "12,0 Infektionen je 1.000 Katheter-Tage.",
      "C": "3,0 Infektionen je 1.000 Katheter-Tage.",
      "D": "6,0 Infektionen je 1.000 Katheter-Tage."
    },
    "answer": "C",
    "explanation": "6 geteilt durch 2.000 ergibt 0,003, multipliziert mit 1.000 entsprechen 3,0 je 1.000 Katheter-Tage. Solche Raten machen Stationen vergleichbar.",
    "id": 427
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Eine Klinik hat 8 meldepflichtige Stürze bei 4.000 Belegungstagen. Wie hoch ist die Sturzrate je 1.000 Belegungstage?",
    "options": {
      "A": "0,5 Stürze je 1.000 Belegungstage.",
      "B": "8,0 Stürze je 1.000 Belegungstage.",
      "C": "2,0 Stürze je 1.000 Belegungstage.",
      "D": "20,0 Stürze je 1.000 Belegungstage."
    },
    "answer": "C",
    "explanation": "8 geteilt durch 4.000 mal 1.000 ergibt 2,0. Die Bezugsgröße macht Zahlen über Stationen und Zeiträume vergleichbar.",
    "id": 428
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Nach einer Änderung bei der Medikationsverordnung sinkt die Fehlerrate von 5 auf 3 pro 1.000 Verordnungen. Welche relative Risikoreduktion entspricht dies?",
    "options": {
      "A": "2 Prozent, denn die Differenz beträgt zwei Fehler je 1.000 Verordnungen.",
      "B": "60 Prozent, denn die neue Rate von 3 wird auf den Ausgangswert von 5 bezogen.",
      "C": "0,2 Prozent, denn die Differenz wird auf alle Verordnungen bezogen.",
      "D": "40 Prozent, denn die Differenz von 2 wird auf den Ausgangswert von 5 bezogen."
    },
    "answer": "D",
    "explanation": "Relative Reduktion: (5 minus 3) geteilt durch 5 gleich 0,4. Die absolute Reduktion beträgt 2 Fälle je 1.000, also 0,2 Prozentpunkte.",
    "id": 429
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Wie lautet die korrekte Bezeichnung für Ereignisse wie unerwartete Todesfälle oder schwere dauerhafte Schäden, die eine unverzügliche Untersuchung erfordern?",
    "options": {
      "A": "Sentinel Event (Warnereignis), das eine gründliche Analyse auslösen sollte.",
      "B": "Beinahe-Schaden, der lediglich in der Statistik am Jahresende erfasst wird.",
      "C": "Critical Incident ohne Patientenbeteiligung, der keine Dokumentation erfordert.",
      "D": "Routineereignis, das in der Visite kurz erwähnt und anschließend abgelegt wird."
    },
    "answer": "A",
    "explanation": "Sentinel Events sind schwere Ereignisse mit Warnfunktion. Sie lösen eine systematische Analyse aus, ohne dass sofort Schuld zugewiesen wird.",
    "id": 430
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Rolle spielt der Gemeinsame Bundesausschuss (G-BA) im Qualitätsmanagement der Krankenhäuser?",
    "options": {
      "A": "Er führt selbst die Zertifizierung aller Krankenhäuser durch und stellt die Zertifikate aus.",
      "B": "Er entscheidet über die Zulassung einzelner Ärzte zur Weiterbildung im Krankenhaus.",
      "C": "Er legt Mindeststandards für internes Qualitätsmanagement fest, auch Fehlermeldesysteme.",
      "D": "Er betreibt das bundesweite CIRS-Meldesystem und wertet alle Meldungen aus."
    },
    "answer": "C",
    "explanation": "Der G-BA konkretisiert die Anforderungen an das einrichtungsinterne Qualitätsmanagement. Dazu gehören Fehlermeldesysteme und Risikomanagement.",
    "id": 431
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Wofür steht die Abkürzung KTQ im Kontext von Krankenhäusern?",
    "options": {
      "A": "Für die Kassenärztliche Terminvergabe-Quote, die Wartezeiten in Praxen misst.",
      "B": "Für einen Katalog technischer Qualitätsanforderungen an Medizinprodukte.",
      "C": "Für ein Kodiersystem zur Verschlüsselung von Diagnosen in der Abrechnung.",
      "D": "Für ein Zertifizierungsverfahren mit Patientenorientierung und Sicherheit."
    },
    "answer": "D",
    "explanation": "KTQ ist ein Verfahren der Krankenhaus-Zertifizierung, das Kriterien zu Patienten- und Mitarbeiterorientierung und Sicherheit beurteilt.",
    "id": 432
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Ein Team führt vor jeder Eingriffsserie ein kurzes Briefing durch und bespricht nach Abschluss ein Debriefing. Welchen Nutzen hat das hauptsächlich?",
    "options": {
      "A": "Es ersetzt die Dokumentation, weil Gespräche inhaltlich genauer sind als Aufzeichnungen.",
      "B": "Es verlängert die Eingriffszeit und wird deshalb bei komplexen Fällen eingesetzt.",
      "C": "Es dient der Beurteilung einzelner Mitarbeiter durch die Ärztliche Leitung.",
      "D": "Es verbessert Lagebild und Kommunikation, sodass Risiken früh erkannt werden."
    },
    "answer": "D",
    "explanation": "Briefing und Debriefing gehören zum Crew Resource Management und stärken Teamkommunikation und Fehlererkennung.",
    "id": 433
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Maßnahme gehört zum Closed-Loop-Prinzip in der Kommunikation bei Anordnungen im Notfall?",
    "options": {
      "A": "Der Sender gibt die Anordnung einmal und verlässt sich darauf, dass sie verstanden wurde.",
      "B": "Der Empfänger bestätigt die Anordnung mit einem Kopfnicken, ohne etwas zu sagen.",
      "C": "Der Sender schreibt die Anordnung nachträglich in die Akte, ohne dass sie dem Team bekannt ist.",
      "D": "Der Empfänger wiederholt die Anordnung laut und der Sender bestätigt, dass sie richtig verstanden wurde."
    },
    "answer": "D",
    "explanation": "Read-back und Bestätigung schließen die Kommunikationsschleife. Das verringert Missverständnisse bei Medikamentennamen und Dosierungen.",
    "id": 434
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Aussage über Checklisten in der Medizin ist am ehesten richtig?",
    "options": {
      "A": "Sie sind in der Chirurgie sinnvoll und zeigen in anderen Bereichen keinerlei Wirkung.",
      "B": "Sie sichern Routineschritte ab, ersetzen aber nicht das klinische Denken.",
      "C": "Sie ersetzen Training und Erfahrung des Teams, sodass diese weniger wichtig werden.",
      "D": "Sie werden von der Leitung ausgefüllt und müssen nicht am Ort der Behandlung gelesen werden."
    },
    "answer": "B",
    "explanation": "Checklisten verringern Auslassungen, setzen aber eine gelebte Teamkultur voraus. Reines Abhaken ohne Aufmerksamkeit bringt wenig.",
    "id": 435
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Bei einer Seitenverwechslung wurde das gesunde Knie operiert. Was gilt als wichtigste Primärprävention?",
    "options": {
      "A": "Die eindeutige Markierung der Eingriffsseite am wachen Patienten und die Seitenprüfung im Time-out.",
      "B": "Eine zusätzliche Berufshaftpflichtversicherung der Klinik für Seitenverwechslungen.",
      "C": "Eine Schulung der Patienten über Anatomie, damit sie Fehler selbst erkennen.",
      "D": "Eine Verkürzung der Eingriffszeit, damit weniger Zeit für Verwechslungen bleibt."
    },
    "answer": "A",
    "explanation": "Die Markierung am wachen Patienten und die laute Bestätigung im Time-out sind die Kernmaßnahmen gegen Seitenverwechslungen.",
    "id": 436
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welchen Vorteil bietet ein Vier-Augen-Prinzip bei der Herstellung hochkonzentrierter Infusionslösungen?",
    "options": {
      "A": "Es verdoppelt die Arbeitsgeschwindigkeit, weil zwei Personen gleichzeitig zubereiten.",
      "B": "Eine zweite Person prüft Wirkstoff und Dosis unabhängig und fängt Verwechslungen ab.",
      "C": "Es ersetzt die Dokumentation des Herstellungsvorgangs im Patientenblatt.",
      "D": "Es verlagert die rechtliche Verantwortung vom Arzt auf die zweite Person."
    },
    "answer": "B",
    "explanation": "Unabhängige Zweitkontrolle ist eine bewährte Barriere. Entscheidend ist, dass die Prüfung wirklich eigenständig und nicht bloß abgenickt wird.",
    "id": 437
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Im Rahmen einer internen Auditierung weicht die Behandlung bei 12 von 40 geprüften Akten von der Hausleitlinie ab. Wie hoch ist die Abweichungsquote?",
    "options": {
      "A": "30 Prozent.",
      "B": "12 Prozent.",
      "C": "3,3 Prozent.",
      "D": "70 Prozent."
    },
    "answer": "A",
    "explanation": "12 geteilt durch 40 ergibt 0,3, also 30 Prozent. Die Auswertung zeigt Bedarf für Ursachenanalyse und Maßnahmen.",
    "id": 438
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Aussage zum Begriff Qualitätsindikator trifft zu?",
    "options": {
      "A": "Es handelt sich um die Gesamtnote eines Krankenhauses, die von der Ärztekammer vergeben wird.",
      "B": "Es handelt sich um ein Gesetz, das Mindestpersonalzahlen je Station verbindlich festlegt.",
      "C": "Es handelt sich um die Zahl der Beschwerden, die ein Patient im Haus abgeben darf.",
      "D": "Eine Messgröße für Struktur-, Prozess- oder Ergebnisqualität, etwa die Wundinfektionsrate."
    },
    "answer": "D",
    "explanation": "Qualitätsindikatoren machen Qualität messbar. Sie müssen risikoadjustiert und mit Referenzbereichen betrachtet werden.",
    "id": 439
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Folge hat die Risikoadjustierung beim Vergleich von Komplikationsraten zwischen Krankenhäusern?",
    "options": {
      "A": "Sie erhöht die Komplikationsrate aller Häuser um einen einheitlichen Prozentsatz.",
      "B": "Sie schließt Häuser mit hoher Fallzahl aus dem Vergleich aus.",
      "C": "Sie berücksichtigt Patientenmerkmale wie Alter und Begleiterkrankungen.",
      "D": "Sie gewichtet die Komplikationen nach den Behandlungskosten."
    },
    "answer": "C",
    "explanation": "Ohne Adjustierung sehen Häuser mit kränkeren Patienten schlechter aus. Die Anpassung macht Raten vergleichbar.",
    "id": 440
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Wie sollte ein Behandlungsfehler gegenüber einem Patienten kommuniziert werden?",
    "options": {
      "A": "Erst nach Abschluss aller rechtlichen Prüfungen, damit keine Angaben später widerrufen werden müssen.",
      "B": "Mündlich und beiläufig auf der Visite, damit keine schriftlichen Spuren entstehen.",
      "C": "Durch die Verwaltung per Standardbrief, weil Ärzte emotional zu stark beteiligt sind.",
      "D": "Zeitnah, ehrlich und mitfühlend, mit Erklärung der Fakten, Entschuldigung und Information über weitere Schritte."
    },
    "answer": "D",
    "explanation": "Offene und empathische Kommunikation entspricht der Aufklärungspflicht und senkt häufig auch die Konfliktintensität.",
    "id": 441
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Was ist ein Critical Incident im Sinne der Patientensicherheit?",
    "options": {
      "A": "Eine schwere Erkrankung, die einen Intensivaufenthalt von mehr als sieben Tagen erfordert.",
      "B": "Ein Ereignis, das zu einem Schaden hätte führen können oder geführt hat.",
      "C": "Ein Rechtsstreit zwischen Patient und Arzt, der durch die Haftpflichtversicherung reguliert wird.",
      "D": "Ein Mangel in der Gebäudetechnik, der eine bauliche Sanierung erfordert."
    },
    "answer": "B",
    "explanation": "Critical Incidents werden im CIRS erfasst. Sie umfassen Beinahe-Schäden ebenso wie unerwünschte Ereignisse.",
    "id": 442
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Warum ist ein hoher Anteil gemeldeter Beinahe-Schäden in einem CIRS nicht automatisch ein schlechtes Zeichen?",
    "options": {
      "A": "Viele Meldungen belegen, dass die Station gefährlicher arbeitet als andere.",
      "B": "Viele Meldungen führen zu einer Haftung der Station gegenüber den betroffenen Patienten.",
      "C": "Viele Meldungen bedeuten, dass die Mitarbeitenden die Arbeit nicht beherrschen.",
      "D": "Viele Meldungen können für eine gelebte Meldekultur sprechen, weil Risiken erkannt und berichtet werden."
    },
    "answer": "D",
    "explanation": "Eine niedrige Meldezahl kann auf Misstrauen oder Angst hinweisen. Entscheidend sind Auswertung und Konsequenzen der Meldungen.",
    "id": 443
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Maßnahme der Medikationssicherheit wirkt Look-alike-sound-alike-Verwechslungen entgegen?",
    "options": {
      "A": "Die Verwendung handschriftlicher Verordnungen, damit der Arzt den Namen selbst schreibt.",
      "B": "Die Abschaffung der Dokumentation, damit sich das Personal auf die Ampullen konzentrieren kann.",
      "C": "Die Entnahme der Medikamente aus der Originalverpackung zur schnelleren Verfügbarkeit.",
      "D": "Tall-Man-Lettering, getrennte Lagerung und klare Kennzeichnung ähnlich klingender oder aussehender Präparate."
    },
    "answer": "D",
    "explanation": "Tall-Man-Lettering hebt unterschiedliche Namensteile hervor, zum Beispiel hydrOXYzine und hydrALAzine. Zusammen mit Lagertrennung reduziert es Fehlgriffe.",
    "id": 444
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Bedeutung hat die Stop-Regel (\"Stop the line\") in einer Sicherheitskultur?",
    "options": {
      "A": "Jede Person darf bei Sicherheitsbedenken einen Vorgang anhalten.",
      "B": "Die Leitung darf Vorgänge anhalten, um Prozesse nicht unnötig zu verzögern.",
      "C": "Mitarbeiter müssen den Vorgang bis zur nächsten Teambesprechung weiterführen.",
      "D": "Der Vorgang wird angehalten, wenn der Patient dies ausdrücklich verlangt."
    },
    "answer": "A",
    "explanation": "Die Möglichkeit, Vorgänge anzuhalten, ist Teil des Crew Resource Management. Sie setzt eine hierarchieübergreifende, sanktionsfreie Kultur voraus.",
    "id": 445
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Aussage zur WHO-Checkliste im Hinblick auf Antibiotikaprophylaxe trifft zu?",
    "options": {
      "A": "Sie fragt, ob die Prophylaxe in den 60 Minuten vor dem Schnitt gegeben wurde.",
      "B": "Sie verlangt die Gabe der Prophylaxe erst nach dem Hautschnitt, damit die Wunde erreicht wird.",
      "C": "Sie schreibt für alle Eingriffe dieselbe Substanz vor, unabhängig von Allergien.",
      "D": "Sie sieht die Prophylaxe bei Notfalleingriffen vor, nicht bei Elektiveingriffen."
    },
    "answer": "A",
    "explanation": "Die Prophylaxe sollte vor dem Schnitt wirksame Gewebespiegel erreichen. Das Time-out prüft das Zeitfenster.",
    "id": 446
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Was bezweckt die Verwendung von Standardarbeitsanweisungen (SOP) im Krankenhaus?",
    "options": {
      "A": "Sie verbieten Abweichungen vom Standard, selbst wenn der Patientenzustand dies erfordert.",
      "B": "Sie legen bewährte Abläufe fest und lassen begründete Abweichung zu.",
      "C": "Sie ersetzen die ärztliche Weiterbildung durch festgelegte Handlungsabläufe.",
      "D": "Sie dienen der Außendarstellung gegenüber den Krankenkassen."
    },
    "answer": "B",
    "explanation": "SOPs standardisieren Routine und schaffen Sicherheit, erlauben aber begründete Abweichung bei besonderen Umständen.",
    "id": 447
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Welche Aufgabe haben Patientensicherheitsbeauftragte oder Risikomanager im Krankenhaus typischerweise?",
    "options": {
      "A": "Sie vertreten das Haus als Anwalt in Haftungsprozessen gegenüber Patienten.",
      "B": "Sie führen die ärztliche Weiterbildung und stellen Zeugnisse aus.",
      "C": "Sie sind für die Abrechnung der Behandlungen gegenüber den Krankenkassen zuständig.",
      "D": "Sie koordinieren Meldesysteme, werten Ereignisse aus und beraten die Leitung."
    },
    "answer": "D",
    "explanation": "Risikomanagement ist eine Querschnittsaufgabe. Sie verbindet Meldungen, Analyse und Maßnahmenplanung.",
    "id": 448
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Wie unterscheidet sich ein unerwünschtes Ereignis von einem Behandlungsfehler?",
    "options": {
      "A": "Ein unerwünschtes Ereignis entsteht durch die Verletzung des Facharztstandards.",
      "B": "Ein Behandlungsfehler liegt vor, sobald irgendeine Komplikation eintritt.",
      "C": "Ein Schaden bei der Behandlung, der nicht auf einen Fehler zurückgehen muss.",
      "D": "Beide Begriffe bedeuten dasselbe und werden in Gesetzen austauschbar verwendet."
    },
    "answer": "C",
    "explanation": "Komplikationen können auch bei korrekter Behandlung auftreten. Ein Behandlungsfehler setzt eine Abweichung vom fachlichen Standard voraus.",
    "id": 449
  },
  {
    "domain": "qualitaetsmanagement_sicherheit",
    "question": "Warum werden Beinahe-Schäden häufiger gemeldet, wenn Rückmeldungen über Maßnahmen an die Meldenden zurückfließen?",
    "options": {
      "A": "Rückmeldungen erhöhen den Verwaltungsaufwand, sodass weniger Fälle erfasst werden.",
      "B": "Rückmeldungen ersetzen die Berichte und sparen den Meldenden Zeit.",
      "C": "Rückmeldungen identifizieren die meldende Person gegenüber der Leitung.",
      "D": "Rückmeldungen zeigen, dass Meldungen etwas bewirken, und stärken das Vertrauen."
    },
    "answer": "D",
    "explanation": "Wer erlebt, dass Meldungen zu Verbesserungen führen, meldet weiter. Fehlende Rückmeldung ist ein häufiger Grund für das Versiegen eines CIRS.",
    "id": 450
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Aufzählung entspricht den fünf Indikationen der Händedesinfektion nach WHO?",
    "options": {
      "A": "Vor Dienstbeginn, vor der Visite, nach Kontakt mit Körperflüssigkeiten, nach der Pause, nach Dienstende",
      "B": "Vor dem Betreten des Zimmers, vor Blutentnahmen, nach dem Ausziehen der Handschuhe, nach der Visite, nach dem Essen auf Station",
      "C": "Vor der Dokumentation, vor Medikamentengabe, nach dem Telefonieren, nach Röntgenbesprechung, nach dem Toilettengang",
      "D": "Vor Patientenkontakt, vor aseptischen Tätigkeiten, nach Kontakt mit Körperflüssigkeiten, nach Patientenkontakt, nach Kontakt mit der Patientenumgebung"
    },
    "answer": "D",
    "explanation": "Die fünf Momente sind vor Patientenkontakt, vor aseptischen Tätigkeiten, nach Kontakt mit potentiell infektiösem Material, nach Patientenkontakt und nach Kontakt mit der Patientenumgebung. Die anderen Aufzählungen sind Alltagssituationen ohne Bezug zur Übertragung.",
    "id": 451
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Einwirkzeit gilt für die hygienische Händedesinfektion mit einem alkoholischen Präparat, sofern der Hersteller nichts anderes festlegt?",
    "options": {
      "A": "5 Sekunden, bis die Hände sichtbar trocken wirken",
      "B": "30 Sekunden bei vollständiger Benetzung der Hände",
      "C": "3 Minuten wie bei der chirurgischen Händedesinfektion",
      "D": "10 Minuten, damit auch Sporen sicher abgetötet werden"
    },
    "answer": "B",
    "explanation": "Für die hygienische Händedesinfektion gelten 30 Sekunden. Die chirurgische Händedesinfektion dauert länger, und Sporen werden durch Alkohol ohnehin nicht zuverlässig abgetötet.",
    "id": 452
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Auf der Station liegt ein Patient mit Clostridioides-difficile-Infektion. Wie sollte die Händehygiene ablaufen?",
    "options": {
      "A": "Hände allein mit alkoholischem Mittel desinfizieren, weil das gegen Sporen reicht",
      "B": "Hände desinfizieren und zusätzlich waschen, weil Alkohol Sporen nicht sicher abtötet",
      "C": "Handschuhe tragen und auf Desinfektion und Waschen verzichten, weil Handschuhe schützen",
      "D": "Hände mit antiseptischer Seife waschen und nicht desinfizieren, weil Alkohol Sporen fördert"
    },
    "answer": "B",
    "explanation": "Alkoholische Händedesinfektionsmittel wirken nicht sporozid. Beim Umgang mit Patienten mit C.-difficile-Infektion wird deshalb zusätzlich mit Wasser und Seife gewaschen, Handschuhe ersetzen die Hygiene nicht.",
    "id": 453
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Therapie ist bei einer ersten Episode einer Clostridioides-difficile-Infektion ohne Besonderheiten gegenwärtig bevorzugt?",
    "options": {
      "A": "Fidaxomicin oral, alternativ Vancomycin oral",
      "B": "Metronidazol intravenös als Standard bei Episoden",
      "C": "Ciprofloxacin oral zur Abdeckung gramnegativer Keime",
      "D": "Loperamid und eine Antibiotikapause ohne spezifische Therapie"
    },
    "answer": "A",
    "explanation": "Die Leitlinien bevorzugen Fidaxomicin, alternativ Vancomycin oral. Metronidazol ist nicht mehr Mittel der ersten Wahl. Hemmung der Darmmotilität kann den Verlauf verschlechtern.",
    "id": 454
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Maßnahme gehört zur Umgebungshygiene bei Clostridioides difficile?",
    "options": {
      "A": "Sporozide Flächendesinfektion und Einzelzimmer mit eigener Toilette",
      "B": "Flächendesinfektion mit alkoholischem Schnelldesinfektionsmittel ohne Einzelzimmer",
      "C": "Reinigung mit Wasser und Spülmittel, weil Desinfektion Sporen aktiviert",
      "D": "Verzicht auf Isolierung, weil die Übertragung über Tröpfchen erfolgt"
    },
    "answer": "A",
    "explanation": "C. difficile bildet Sporen, die auf Flächen lange überleben. Es braucht ein sporozides Flächenmittel und räumliche Trennung, am besten mit eigener Toilette. Die Übertragung ist fäkal-oral, nicht über Tröpfchen.",
    "id": 455
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Bei welcher Konstellation ist ein MRSA-Screening bei Aufnahme nach der KRINKO-Empfehlung angezeigt?",
    "options": {
      "A": "Bei Patienten mit Fieber innerhalb der letzten Woche",
      "B": "Bei bekannter MRSA-Anamnese oder Kontakt zu MRSA-Trägern im letzten Jahr",
      "C": "Bei Patienten, die zur ambulanten Bildgebung kommen",
      "D": "Bei Patienten, die ein Antibiotikum aus der Gruppe der Penicilline eingenommen haben"
    },
    "answer": "B",
    "explanation": "Die KRINKO nennt Risikofaktoren wie MRSA-Anamnese, Kontakt zu Trägern, chronische Pflegebedürftigkeit oder Hautdefekte. Fieber, ambulante Bildgebung oder Penicilline sind keine Risikoindikation für ein Screening.",
    "id": 456
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Abstrichorte gehören zum MRSA-Screening?",
    "options": {
      "A": "Beide Nasenvorhöfe, Rachen und Wunden",
      "B": "Rektum, Urethra und Zervix",
      "C": "Gehörgang und Konjunktiven beidseits",
      "D": "Sputum, Stuhl und Urin als Sammelprobe"
    },
    "answer": "A",
    "explanation": "Der MRSA-Screeningabstrich erfasst Nasenvorhöfe und Rachen sowie Wunden und Katheteraustritte. Rektum oder Sammelproben sind für andere Erreger wie VRE oder MRGN relevant.",
    "id": 457
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wie wird ein MRSA-Träger üblicherweise saniert?",
    "options": {
      "A": "Systemische Gabe von Vancomycin für zwei Wochen über einen zentralen Zugang",
      "B": "Orale Gabe von Linezolid für drei Tage zur Dekolonisierung des Darms",
      "C": "Abwarten, weil die Besiedlung bei Gesunden nach vier Wochen verschwindet",
      "D": "Mupirocin-Nasensalbe, antiseptische Ganzkörperwaschung und Rachenantiseptik"
    },
    "answer": "D",
    "explanation": "Die Sanierung kombiniert eine Nasensalbe mit antiseptischen Waschungen und Mundrachenspülungen über etwa fünf Tage. Systemische Antibiotika sind der Infektion, nicht der Besiedlung vorbehalten.",
    "id": 458
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welcher Erreger ist durch die Gene vanA und vanB gekennzeichnet?",
    "options": {
      "A": "Methicillin-resistente Staphylococcus aureus (MRSA)",
      "B": "Vancomycin-resistente Enterokokken (VRE)",
      "C": "Extended-Spectrum-Betalaktamase-bildende Escherichia coli",
      "D": "Carbapenemase-bildende Klebsiella pneumoniae"
    },
    "answer": "B",
    "explanation": "Die Gene vanA und vanB vermitteln Glykopeptidresistenz bei Enterokokken. MRSA trägt mecA, ESBL-Bildner tragen Betalaktamase-Gene und Carbapenemasebildner entsprechende Carbapenemasegene.",
    "id": 459
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Eine Patientin hat Pseudomonas aeruginosa, resistent gegen Piperacillin, Ceftazidim und Ciprofloxacin, sensibel gegen Meropenem. Wie wird der Erreger klassifiziert?",
    "options": {
      "A": "4MRGN, weil drei Antibiotika getestet wurden und resistent sind",
      "B": "2MRGN, weil Carbapeneme wirksam bleiben",
      "C": "3MRGN, weil drei der vier Antibiotikagruppen betroffen sind",
      "D": "Er zählt nicht als MRGN, weil Pseudomonas natürlicherweise resistent ist"
    },
    "answer": "C",
    "explanation": "Die MRGN-Einstufung zählt die resistenten Gruppen aus Acylureidopenicillinen, Cephalosporinen der dritten und vierten Generation, Fluorchinolonen und Carbapenemen. Hier sind drei betroffen, Meropenem wirkt noch.",
    "id": 460
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Isolierung ist bei einem 4MRGN-Erreger im Krankenhaus üblicherweise vorgesehen?",
    "options": {
      "A": "Keine besondere Maßnahme über die Basishygiene hinaus",
      "B": "Einzelzimmer mit Kontaktisolierung und Schutzkittel",
      "C": "Aerogene Isolierung mit FFP2-Maske und Unterdruckzimmer",
      "D": "Umkehrisolierung mit sterilem Schutzanzug für das Personal"
    },
    "answer": "B",
    "explanation": "4MRGN erfordert in der Regel eine Isolierung mit Kontaktmaßnahmen. Eine aerogene Isolierung ist Erregern vorbehalten, die über die Luft übertragen werden, etwa Tuberkulose oder Masern.",
    "id": 461
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Bei welchem Erreger ist eine Isolierung mit FFP2-Maske in einem Zimmer mit geeigneter Belüftung erforderlich?",
    "options": {
      "A": "Bei Norovirus-Gastroenteritis",
      "B": "Bei offener Lungentuberkulose",
      "C": "Bei MRSA-Besiedlung der Nase",
      "D": "Bei Hepatitis A in der akuten Phase"
    },
    "answer": "B",
    "explanation": "Offene Lungentuberkulose, Masern und Varizellen werden aerogen übertragen und verlangen FFP2 und Raumlufttechnik. Noroviren, MRSA und Hepatitis A werden über Kontakt oder fäkal-oral übertragen.",
    "id": 462
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Ein Kind mit Verdacht auf Meningokokken-Meningitis wird aufgenommen. Welche Schutzmaßnahme ist für das Personal vorgesehen?",
    "options": {
      "A": "Aerogene Isolierung mit FFP2-Maske für die gesamte Dauer des Krankenhausaufenthalts",
      "B": "Keine Maßnahme, weil Meningokokken über Blut übertragen werden",
      "C": "Tröpfchenisolierung mit Mund-Nasen-Schutz bis 24 Stunden nach Therapiebeginn",
      "D": "Umkehrisolierung, damit das Kind vor Erregern des Personals geschützt wird"
    },
    "answer": "C",
    "explanation": "Meningokokken werden über Tröpfchen übertragen, deshalb gilt eine Tröpfchenisolierung bis 24 Stunden nach Therapiebeginn. Eine Chemoprophylaxe der Kontaktpersonen kommt hinzu.",
    "id": 463
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wie ist die Meldepflicht bei Verdacht auf Masern nach dem Infektionsschutzgesetz?",
    "options": {
      "A": "Anonyme Meldung durch das Labor nach Erregernachweis innerhalb einer Woche",
      "B": "Meldung an das Robert Koch-Institut direkt durch den Arzt am Monatsende",
      "C": "Namentliche Meldung des Arztes ans Gesundheitsamt binnen 24 Stunden",
      "D": "Keine Meldepflicht, weil Masern durch Impfung ausgeschlossen werden können"
    },
    "answer": "C",
    "explanation": "Bei Verdacht, Erkrankung und Tod an Masern besteht eine namentliche Meldepflicht des Arztes. Die Meldung geht unverzüglich, spätestens binnen 24 Stunden an das Gesundheitsamt, nicht direkt an das RKI.",
    "id": 464
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Ein Labor weist Salmonellen im Stuhl nach. Welche Meldung ist vorgesehen?",
    "options": {
      "A": "Namentliche Meldung des Labors an das Gesundheitsamt",
      "B": "Anonyme Sammelmeldung des Labors an das Landesamt am Jahresende",
      "C": "Meldung durch den Hausarzt, weil das Labor keine Meldepflicht hat",
      "D": "Keine Meldung, solange der Patient keine Symptome hat"
    },
    "answer": "A",
    "explanation": "Der Erregernachweis bestimmter Krankheitserreger ist für Labore namentlich meldepflichtig. Der Nachweis ersetzt nicht die Meldung durch den behandelnden Arzt bei Verdacht auf Erkrankung in bestimmten Fällen.",
    "id": 465
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Auf einer Station erkranken innerhalb von zwei Tagen vier Patienten an einer Durchfallerkrankung mit wahrscheinlich gemeinsamer Ursache. Was ist zu tun?",
    "options": {
      "A": "Den Ausbruch erst melden, wenn ein Erreger sicher nachgewiesen ist",
      "B": "Die Ärztekammer informieren, weil sie für Ausbrüche in Krankenhäusern zuständig ist",
      "C": "Die Hygienefachkraft in Kenntnis setzen und intern dokumentieren",
      "D": "Das Gesundheitsamt informieren, auch wenn der Erreger noch unbekannt ist"
    },
    "answer": "D",
    "explanation": "Gehäuftes Auftreten gleichartiger Erkrankungen mit vermutetem epidemischen Zusammenhang muss unabhängig vom Erregernachweis gemeldet werden. Die Hygienefachkraft wird einbezogen, aber das Gesundheitsamt ist Adressat.",
    "id": 466
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wer berät nach dem Infektionsschutzgesetz die Krankenhäuser zu Prävention nosokomialer Infektionen, und wo ist sie angesiedelt?",
    "options": {
      "A": "Der Gemeinsame Bundesausschuss bei den Krankenkassen",
      "B": "Die Bundesärztekammer mit ihrer Ständigen Impfkommission",
      "C": "Die KRINKO beim Robert Koch-Institut",
      "D": "Die Weltgesundheitsorganisation durch ihr Regionalbüro in Berlin"
    },
    "answer": "C",
    "explanation": "Die KRINKO gibt Empfehlungen zur Krankenhaushygiene und ist beim RKI angesiedelt. Die STIKO ist für Impfempfehlungen zuständig und gleichfalls am RKI angesiedelt, aber nicht bei der Bundesärztekammer.",
    "id": 467
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Was gilt nach dem Infektionsschutzgesetz für den Leiter eines Krankenhauses in Bezug auf nosokomiale Infektionen?",
    "options": {
      "A": "Er muss Patienten bei Aufnahme auf multiresistente Erreger untersuchen lassen.",
      "B": "Er muss Infektionen und resistente Erreger erfassen, bewerten und Maßnahmen zur Verhütung durchführen lassen.",
      "C": "Er muss die Meldung nosokomialer Infektionen an die Ärztekammer sicherstellen.",
      "D": "Er muss die Verantwortung auf den jeweils behandelnden Arzt übertragen und kann sich entlasten."
    },
    "answer": "B",
    "explanation": "Das Gesetz verpflichtet die Leitung zu Erfassung, Bewertung und Umsetzung von Präventionsmaßnahmen, einschließlich Hygieneplänen. Ein Totalscreening ist nicht vorgeschrieben, und die Verantwortung lässt sich nicht delegieren.",
    "id": 468
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Ein Endoskop berührt die Schleimhaut, dringt aber nicht in sterile Körperregionen ein. Welcher Gruppe der Medizinprodukte gehört es nach dem Aufbereitungsschema an und was gilt?",
    "options": {
      "A": "Kritisch, es wird zwingend sterilisiert",
      "B": "Unkritisch, es wird gereinigt",
      "C": "Semikritisch, wird desinfiziert",
      "D": "Nichtinvasiv, es wird abgewischt"
    },
    "answer": "C",
    "explanation": "Produkte mit Kontakt zur Schleimhaut sind semikritisch und werden gereinigt und desinfiziert. Kritisch sind Produkte, die Haut oder Schleimhaut durchdringen und steril sein müssen.",
    "id": 469
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wie wird bei elektiven Eingriffen mit der Haarentfernung zur Vermeidung postoperativer Wundinfektionen vorgegangen?",
    "options": {
      "A": "Nassrasur am Vorabend, damit die Haut glatt ist",
      "B": "Enthaarungscreme am Vorabend im gesamten Operationsgebiet",
      "C": "Rasur im Operationssaal mit Einmalrasierer nach dem Abdecken",
      "D": "Haare bei Bedarf kurz vor dem Eingriff mit Clipper kürzen"
    },
    "answer": "D",
    "explanation": "Mikroverletzungen durch Nassrasur begünstigen Infektionen. Wenn Haare stören, werden sie kurz vor dem Eingriff mit einem Clipper gekürzt.",
    "id": 470
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wann sollte die perioperative Antibiotikaprophylaxe bei einem elektiven Eingriff in der Regel gegeben werden?",
    "options": {
      "A": "Als Einzeldosis innerhalb von 60 Minuten vor dem Hautschnitt",
      "B": "Erst nach Abschluss der Operation auf der Normalstation",
      "C": "Am Abend vor der Operation als Dreitagesserie",
      "D": "Nach Wundverschluss im Aufwachraum und dann fünf Tage weiter"
    },
    "answer": "A",
    "explanation": "Die Prophylaxe soll als Einzeldosis kurz vor dem Hautschnitt gegeben werden, damit am Wundrand wirksame Spiegel bestehen. Eine verlängerte Gabe senkt das Infektionsrisiko nicht zusätzlich.",
    "id": 471
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Maßnahme gehört zum Bündel für das Legen eines zentralen Venenkatheters?",
    "options": {
      "A": "Sterile Handschuhe und eine Hautdesinfektion mit wässriger Lösung vor dem Anlegen des Katheters am Patienten",
      "B": "Eine Händedesinfektion und das Tragen von Untersuchungshandschuhen",
      "C": "Verzicht auf Haube und Kittel, wenn der Katheter kurz liegen soll",
      "D": "Maximale Barrieremaßnahmen mit Haube, Mund-Nasen-Schutz, sterilem Kittel, sterilen Handschuhen und großem Abdecktuch"
    },
    "answer": "D",
    "explanation": "Das ZVK-Bündel verlangt maximale Barrieremaßnahmen, eine alkoholische Hautantiseptik mit Chlorhexidin und eine tägliche Prüfung der Indikation. Einfache Handschuhe reichen nicht.",
    "id": 472
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Ein Patient hat seit fünf Tagen einen transurethralen Dauerkatheter ohne klare Indikation. Wie sollte vorgegangen werden?",
    "options": {
      "A": "Die Indikation täglich prüfen und den Katheter entfernen, sobald sie entfällt",
      "B": "Den Katheter bis zum Ende des stationären Aufenthalts liegen lassen",
      "C": "Eine tägliche Spülung mit antiseptischer Lösung durchführen, um Infektionen zu vermeiden",
      "D": "Den Katheter wöchentlich wechseln, damit sich kein Biofilm bildet"
    },
    "answer": "A",
    "explanation": "Harnwegskatheter sind der häufigste Auslöser nosokomialer Harnwegsinfektionen. Die Indikation wird täglich geprüft, und Spülungen oder routinemäßiger Wechsel senken das Risiko nicht.",
    "id": 473
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Aussage zur Antibiotic-Stewardship-Strategie ist richtig?",
    "options": {
      "A": "Die Therapie wird ohne Neubewertung bis zum geplanten Ende fortgeführt, um Resistenzen vorzubeugen.",
      "B": "Breitspektrumantibiotika sollten möglichst lange gegeben werden, damit kein Erreger übersehen wird.",
      "C": "Die Dauer einer Therapie richtet sich nach der Laborkapazität der Station.",
      "D": "Nach 48 bis 72 Stunden wird die Therapie anhand von Klinik und Mikrobiologie neu bewertet und gegebenenfalls deeskaliert."
    },
    "answer": "D",
    "explanation": "Stewardship umfasst die Neubewertung nach 48 bis 72 Stunden, Deeskalation, Fokussierung, Dosisoptimierung, Umstellung von intravenös auf oral und eine begrenzte Therapiedauer.",
    "id": 474
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Bei einem Patienten mit Verdacht auf Sepsis sollen Blutkulturen abgenommen werden. Was ist richtig?",
    "options": {
      "A": "Ein Paar aus dem liegenden Katheter nach der ersten Antibiotikagabe",
      "B": "Drei Paare nach der Visite am Folgetag, um die Ausbeute zu erhöhen",
      "C": "Zwei Paare aus verschiedenen Punktionsstellen vor der Antibiotikagabe",
      "D": "Ein einzelnes aerobes Fläschchen aus der Kubitalvene, weil Anaerobier selten sind"
    },
    "answer": "C",
    "explanation": "Zwei Blutkulturpaare aus getrennten Punktionsstellen vor Antibiotikagabe erhöhen die Aussagekraft. Eine Verzögerung der Antibiotikatherapie, besonders bei Schock, ist nicht vertretbar.",
    "id": 475
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welcher Anti-HBs-Wert gilt bei medizinischem Personal als Hinweis auf fehlenden Schutz gegen Hepatitis B?",
    "options": {
      "A": "Ein Anti-HBs unter 100 IE pro Liter gilt als nicht geschützt",
      "B": "Ein Anti-HBs unter 1 IE pro Liter gilt als nicht geschützt",
      "C": "Ein Anti-HBs unter 1000 IE pro Liter gilt als nicht geschützt",
      "D": "Ein Anti-HBs unter 10 IE pro Liter gilt als nicht geschützt"
    },
    "answer": "D",
    "explanation": "Als Schutz gilt ein Anti-HBs von mindestens 10 IE pro Liter. Ein Wert von 100 IE pro Liter ist die Zielgröße nach der Grundimmunisierung und gilt als zuverlässiger Schutz.",
    "id": 476
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Ein Arzt sticht sich an einer Nadel eines Patienten mit bekannter HIV-Infektion und nachweisbarer Viruslast. Was ist zuerst zu tun?",
    "options": {
      "A": "Die Wunde auszuquetschen, ein Pflaster anzulegen und den Vorfall nach Ende der Schicht dem Vorgesetzten zu melden",
      "B": "Blutfluss fördern, Stichkanal spülen und desinfizieren, sofort den Arzt zur Beratung über eine HIV-Postexpositionsprophylaxe kontaktieren",
      "C": "Die Wunde zu ignorieren und nach drei Monaten einen HIV-Test durchzuführen",
      "D": "Die Wunde zu verbinden und die Postexpositionsprophylaxe erst nach dem Testergebnis zu beginnen"
    },
    "answer": "B",
    "explanation": "Nach Stichverletzung wird die Blutung gefördert, die Stelle desinfiziert und die Prophylaxe so früh wie möglich, bestenfalls in den ersten Stunden, begonnen. Abwarten kostet Wirksamkeit.",
    "id": 477
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wie lange wird eine HIV-Postexpositionsprophylaxe in der Regel durchgeführt?",
    "options": {
      "A": "Sieben Tage mit einem einzelnen Wirkstoff",
      "B": "Vier Wochen mit mehreren antiretroviralen Substanzen",
      "C": "Drei Monate mit einer Zweierkombination",
      "D": "Ein Jahr mit einer Dreierkombination in niedriger Dosis"
    },
    "answer": "B",
    "explanation": "Die HIV-PEP dauert vier Wochen und besteht aus einer Kombination von Wirkstoffen. Der Beginn soll so früh wie möglich, spätestens innerhalb weniger Stunden bis Tage nach der Exposition erfolgen.",
    "id": 478
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Eine Mitarbeiterin ohne Hepatitis-B-Impfung erleidet eine Nadelstichverletzung an einer HBsAg-positiven Indexperson. Was ist angezeigt?",
    "options": {
      "A": "Die aktive Impfung nach vier Wochen",
      "B": "Hepatitis-B-Immunglobulin ohne Impfung",
      "C": "Abwarten und nach drei Monaten HBsAg bestimmen",
      "D": "Impfung plus Immunglobulin möglichst bald"
    },
    "answer": "D",
    "explanation": "Bei ungeimpften Exponierten gilt die Simultanprophylaxe aus Impfung und Immunglobulin, am besten innerhalb von 24 Stunden. Abwarten oder nur eine der beiden Komponenten ist nicht ausreichend.",
    "id": 479
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Bei einer Stichverletzung durch eine Hepatitis-C-positive Person gilt welche Besonderheit?",
    "options": {
      "A": "Es wird sofort eine Impfung gegeben, die die Infektion verhindert.",
      "B": "Es wird Hepatitis-C-Immunglobulin innerhalb von 48 Stunden gegeben.",
      "C": "Es ist keine Kontrolle erforderlich, weil eine Übertragung über Nadelstichverletzungen bei Hepatitis C unmöglich ist.",
      "D": "Es gibt keine wirksame Postexpositionsprophylaxe, Verlaufskontrollen mit Antikörper- und PCR-Untersuchungen sind angezeigt."
    },
    "answer": "D",
    "explanation": "Gegen Hepatitis C existiert weder Impfung noch Immunglobulin. Nach Exposition wird engmaschig kontrolliert, und eine akute Infektion kann früh behandelt werden.",
    "id": 480
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wie sind Nadelstichverletzungen im Krankenhaus rechtlich einzuordnen?",
    "options": {
      "A": "Als Arbeitsunfall, der dem Durchgangsarzt und dem Unfallversicherungsträger gemeldet werden soll",
      "B": "Als Privatangelegenheit des Mitarbeiters ohne Meldepflicht an Arbeitgeber oder Versicherung",
      "C": "Als Berufskrankheit, die erst nach einer Infektion angezeigt wird",
      "D": "Als Haftpflichtfall des Patienten, der die Verletzung verursacht hat"
    },
    "answer": "A",
    "explanation": "Eine Nadelstichverletzung bei der Arbeit ist ein Arbeitsunfall und sollte gemeldet und beim D-Arzt dokumentiert werden. Das sichert spätere Ansprüche, falls eine Infektion folgt.",
    "id": 481
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Maßnahme zur Prävention von Nadelstichverletzungen ist vorgeschrieben?",
    "options": {
      "A": "Das Tragen von zwei Paar Untersuchungshandschuhen als einzige Schutzmaßnahme",
      "B": "Das Zurückstecken der Kanüle in die Schutzkappe, um die Ablage zu sparen",
      "C": "Sichere Instrumente und kein Wiederaufstecken der Kappe",
      "D": "Das Sammeln gebrauchter Kanülen in einem offenen Eimer auf dem Stationsflur"
    },
    "answer": "C",
    "explanation": "Nach den Regeln für biologische Arbeitsstoffe sind Instrumente mit Sicherheitsmechanismus zu verwenden und Kanülen nicht wieder zu verschließen. Entsorgt wird in durchstichsicheren Behältern.",
    "id": 482
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Eine 66-jährige Patientin ohne Vorerkrankung fragt nach Impfungen. Welche Impfung empfiehlt die STIKO für Personen ab 60 Jahren routinemäßig?",
    "options": {
      "A": "Jährliche Influenza-Impfung mit Hochdosis- oder adjuvantiertem Impfstoff, Pneumokokken-Impfung und Herpes-zoster-Impfung",
      "B": "Jährliche Hepatitis-B-Impfung und eine einmalige BCG-Impfung",
      "C": "Meningokokken-B-Impfung und FSME-Impfung als Regelimpfung bei Menschen im Rentenalter ohne Risikofaktoren",
      "D": "Gelbfieberimpfung als Standardimpfung ohne Reiseanlass"
    },
    "answer": "A",
    "explanation": "Ab 60 Jahren empfiehlt die STIKO die Influenza-Impfung jährlich, die Pneumokokken-Impfung einmalig und die Herpes-zoster-Impfung mit zwei Dosen. Die anderen Impfungen sind nicht Standard oder an Anlass gebunden.",
    "id": 483
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wie oft wird die Impfung gegen Tetanus und Diphtherie bei Erwachsenen aufgefrischt?",
    "options": {
      "A": "Im Abstand von zwei Jahren, jeweils mit Pertussis-Komponente",
      "B": "Einmalig im Erwachsenenalter, danach nicht mehr",
      "C": "Im Abstand von 20 Jahren, einmalig mit Poliokomponente",
      "D": "Alle zehn Jahre, einmal mit Pertussis-Anteil"
    },
    "answer": "D",
    "explanation": "Die Auffrischung von Tetanus und Diphtherie erfolgt alle zehn Jahre. Einmal im Erwachsenenalter wird der Impfstoff mit Pertussis-Komponente gegeben.",
    "id": 484
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Aussage zu Lebendimpfstoffen ist richtig?",
    "options": {
      "A": "Sie werden bevorzugt bei Patienten unter hochdosierter Steroidtherapie eingesetzt.",
      "B": "Sie sind in der Schwangerschaft zum Schutz des Kindes empfohlen.",
      "C": "Sie sind in Schwangerschaft und bei schwerer Immunsuppression kontraindiziert.",
      "D": "Sie müssen im Abstand von mindestens zehn Jahren gegeben werden."
    },
    "answer": "C",
    "explanation": "Lebendimpfstoffe enthalten vermehrungsfähige abgeschwächte Erreger. Bei Immunsuppression oder Schwangerschaft sind sie kontraindiziert, der Abstand zu anderen Lebendimpfstoffen beträgt gegebenenfalls vier Wochen.",
    "id": 485
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Wer muss nach dem Infektionsschutzgesetz einen Masernschutz nachweisen?",
    "options": {
      "A": "Beschäftigte müssen jährlich einen neuen Masernantikörpertiter vorlegen.",
      "B": "Pflegekräfte, nicht Ärzte, müssen einen Masernschutz nachweisen.",
      "C": "Beschäftigte der Kinderklinik müssen geimpft sein.",
      "D": "Beschäftigte in medizinischen Einrichtungen, die nach 1970 geboren wurden"
    },
    "answer": "D",
    "explanation": "Das Gesetz verlangt von Beschäftigten in Gemeinschafts- und medizinischen Einrichtungen, die nach 1970 geboren wurden, den Nachweis von Impfung oder Immunität. Es gilt berufsgruppenübergreifend.",
    "id": 486
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Maßnahme ist nach Kontakt zu Masern bei einem ungeimpften Patienten möglichst innerhalb von 72 Stunden sinnvoll?",
    "options": {
      "A": "Eine Gabe von Oseltamivir über fünf Tage",
      "B": "Eine Gabe von Aciclovir intravenös",
      "C": "Eine Riegelungsimpfung mit Masern-Mumps-Röteln-Impfstoff",
      "D": "Keine Maßnahme, weil Impfung nach Kontakt wirkungslos ist"
    },
    "answer": "C",
    "explanation": "Bei Kontakt zu Masern kann die Impfung innerhalb von drei Tagen die Erkrankung verhindern. Immunglobuline kommen bei Schwangeren, Säuglingen oder Immunsupprimierten in Betracht, Antivirale sind nicht indiziert.",
    "id": 487
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Eine Schwangere ohne Varizellen-Immunität hatte Kontakt zu einem Kind mit Windpocken. Was ist angezeigt?",
    "options": {
      "A": "Varizella-Zoster-Immunglobulin binnen 96 Stunden",
      "B": "Eine Lebendimpfung sofort, weil sie im Kontaktfall sicher ist",
      "C": "Aciclovir oral vorbeugend für vier Wochen",
      "D": "Keine Maßnahme, weil Windpocken in der Schwangerschaft harmlos sind"
    },
    "answer": "A",
    "explanation": "Bei Schwangeren ohne Immunität nach Kontakt ist eine passive Immunisierung mit Varizella-Zoster-Immunglobulin vorgesehen. Eine Lebendimpfung ist in der Schwangerschaft kontraindiziert.",
    "id": 488
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Isolierung gilt bei Verdacht auf Norovirus-Gastroenteritis auf Station?",
    "options": {
      "A": "Einzelzimmer oder Kohorte, Kontaktschutz, viruzides Händemittel",
      "B": "Keine Isolierung, weil die Erkrankung selbstlimitierend ist",
      "C": "Aerogene Isolierung mit FFP2-Maske in einem Zimmer mit Unterdruck",
      "D": "Umkehrisolierung, damit der Patient nicht durch das Personal angesteckt wird"
    },
    "answer": "A",
    "explanation": "Noroviren sind hochansteckend und überleben auf Flächen. Es gelten Kontaktmaßnahmen, Händedesinfektion mit viruzidem Präparat und räumliche Trennung.",
    "id": 489
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Was beschreibt die Risikoeinteilung von Medizinprodukten in kritisch, semikritisch und unkritisch?",
    "options": {
      "A": "Sie richtet sich nach dem Anschaffungspreis des Produkts und bestimmt die Garantiezeit.",
      "B": "Sie richtet sich nach dem Kontakt mit Haut, Schleimhaut oder Gewebe.",
      "C": "Sie richtet sich nach dem Alter des Patienten und bestimmt die Verwendungsdauer.",
      "D": "Sie richtet sich nach der Größe des Produkts und bestimmt den Lagerort."
    },
    "answer": "B",
    "explanation": "Die Einstufung beschreibt das Infektionsrisiko durch den Kontakt, etwa Gewebedurchdringung oder Schleimhautkontakt, und legt das Aufbereitungsverfahren fest.",
    "id": 490
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Aussage zu Clostridioides difficile stimmt?",
    "options": {
      "A": "Die Infektion tritt bevorzugt nach Impfungen auf.",
      "B": "Das Risiko steigt nach Antibiotikatherapie, besonders mit Clindamycin, Cephalosporinen und Fluorchinolonen.",
      "C": "Die Erkrankung entsteht durch die Aufnahme von Penicillin in der Nahrung bei Patienten mit Allergie",
      "D": "Sie betrifft bevorzugt junge Gesunde ohne Antibiotikaanamnese."
    },
    "answer": "B",
    "explanation": "Eine Antibiotikatherapie stört die Darmflora und begünstigt die Besiedlung mit C. difficile. Besonders risikoreich sind Clindamycin, Cephalosporine und Fluorchinolone.",
    "id": 491
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Was ist die empfohlene Therapie bei mehrfach rezidivierender Clostridioides-difficile-Infektion?",
    "options": {
      "A": "Fidaxomicin, Vancomycin-Ausschleichschema oder Stuhltransfer",
      "B": "Dauerhafte Prophylaxe mit Metronidazol über ein Jahr.",
      "C": "Hochdosierte Loperamidgabe zur Stilllegung des Darms.",
      "D": "Eine einmalige Impfung mit einem Totimpfstoff gegen C. difficile."
    },
    "answer": "A",
    "explanation": "Bei mehrfachen Rezidiven kommen Fidaxomicin, ein Vancomycin-Ausschleichschema oder ein mikrobiotabasierter Stuhltransfer in Frage. Motilitätshemmer sind riskant, und es gibt keinen Standardimpfstoff.",
    "id": 492
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Ein Patient mit Verdacht auf offene Lungentuberkulose liegt im Einzelzimmer. Welche Maßnahme für das Personal ist richtig?",
    "options": {
      "A": "FFP2-Maske beim Betreten des Zimmers und Husten- und Niesetikette für den Patienten mit chirurgischem Mund-Nasen-Schutz beim Transport",
      "B": "Chirurgischer Mund-Nasen-Schutz des Personals, offene Zimmertür und Lüftung über den Stationsflur zur Verdünnung",
      "C": "Schutzkittel und Handschuhe ohne Atemschutz",
      "D": "Keine Maßnahme, bis die Kultur nach sechs Wochen positiv ist"
    },
    "answer": "A",
    "explanation": "Tuberkulose wird aerogen übertragen. Das Personal trägt FFP2, der Patient bei Transport einen Mund-Nasen-Schutz. Kontaktschutz allein reicht nicht.",
    "id": 493
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Meldung ist bei Nachweis von HIV durch das Labor vorgesehen?",
    "options": {
      "A": "Eine namentliche Meldung an das Gesundheitsamt innerhalb von 24 Stunden",
      "B": "Keine Meldung, weil HIV vom Datenschutz ausgenommen ist",
      "C": "Eine Meldung an die Ärztekammer mit Angabe von Name und Anschrift",
      "D": "Eine nichtnamentliche Meldung direkt an das Robert Koch-Institut"
    },
    "answer": "D",
    "explanation": "Der direkte Nachweis von HIV wird nichtnamentlich gemeldet, und zwar an das RKI. Namentlich meldepflichtig sind andere Erkrankungen, etwa Masern oder Tuberkulose.",
    "id": 494
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Aussage zu Handschuhen im Rahmen der Basishygiene ist richtig?",
    "options": {
      "A": "Handschuhe machen die Händedesinfektion nach dem Patientenkontakt überflüssig.",
      "B": "Handschuhe können bei mehreren Patienten nacheinander getragen werden, wenn sie desinfiziert werden.",
      "C": "Handschuhe ersetzen keine Händedesinfektion, die Hände werden nach dem Ausziehen desinfiziert.",
      "D": "Handschuhe sind bei geschlossener Haut nicht nötig, auch bei Kontakt mit Blut."
    },
    "answer": "C",
    "explanation": "Handschuhe schützen vor Kontamination, sind aber nicht keimfrei und können Mikrolöcher haben. Deshalb werden die Hände nach dem Ausziehen desinfiziert, und Handschuhe werden zwischen Patienten gewechselt.",
    "id": 495
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Information gehört in einen Hygieneplan nach dem Infektionsschutzgesetz?",
    "options": {
      "A": "Die Gehaltsstufen des Pflegepersonals und die Dienstplanung",
      "B": "Die Einkaufspreise von Desinfektionsmitteln und Verbrauchsmaterialien samt Lieferverträgen der Klinikapotheke",
      "C": "Festgelegte Verfahrensweisen zur Reinigung, Desinfektion, Sterilisation, Händehygiene und zum Umgang mit Wäsche und Abfall",
      "D": "Die Abrechnungsziffern der Fallpauschalen mit Hygienezuschlägen"
    },
    "answer": "C",
    "explanation": "Der Hygieneplan legt innerbetriebliche Verfahrensweisen zur Infektionshygiene fest. Personal-, Einkaufs- und Abrechnungsfragen gehören nicht hinein.",
    "id": 496
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Bis wann soll die Postexpositionsprophylaxe gegen HIV spätestens begonnen werden, damit sie noch sinnvoll ist?",
    "options": {
      "A": "So früh wie möglich, spätestens innerhalb von 72 Stunden",
      "B": "Innerhalb von zwei Wochen nach der Exposition",
      "C": "Erst nach Vorliegen des serologischen Befundes der Indexperson",
      "D": "Innerhalb eines Monats, weil das Virus erst dann das Blut erreicht"
    },
    "answer": "A",
    "explanation": "Je früher die PEP beginnt, desto wirksamer ist sie. Nach 72 Stunden ist der Nutzen sehr fraglich. Das Warten auf Befunde ist nicht vertretbar.",
    "id": 497
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Was bezeichnet die Surveillance nosokomialer Infektionen im Krankenhaus?",
    "options": {
      "A": "Die Überwachung der Mitarbeiter durch den Betriebsarzt bei Impfungen",
      "B": "Die Prüfung der Abrechnung von Infektionsfällen durch die Krankenkasse",
      "C": "Die systematische Erfassung und Auswertung von Infektionen mit Rückmeldung",
      "D": "Die Zulassung von Krankenhäusern als Plankrankenhaus durch die Landesbehörde"
    },
    "answer": "C",
    "explanation": "Surveillance bedeutet kontinuierliche Datensammlung und Auswertung, zum Beispiel im KISS, um Infektionsraten zu erkennen und zu senken.",
    "id": 498
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Eine Patientin hat Fieber und Husten, die Influenza-PCR ist positiv. Welche Isolierung ist üblich?",
    "options": {
      "A": "Aerogene Isolierung mit Unterdruckzimmer",
      "B": "Tröpfchenisolierung mit chirurgischem Mund-Nasen-Schutz",
      "C": "Keine Isolierung, weil die Übertragung über Blut erfolgt",
      "D": "Umkehrisolierung zum Schutz der Patientin"
    },
    "answer": "B",
    "explanation": "Influenza wird hauptsächlich über Tröpfchen übertragen. Mund-Nasen-Schutz, Händehygiene und Einzelzimmer oder Kohorte sind üblich. FFP2 kann bei aerosolgenerierenden Maßnahmen nötig sein.",
    "id": 499
  },
  {
    "domain": "hygiene_infektionsschutz",
    "question": "Welche Voraussetzung ist für die hygienische Händedesinfektion wichtig?",
    "options": {
      "A": "Die Hände sind vor der Desinfektion mit warmem Wasser angefeuchtet.",
      "B": "Die Hände sind frei von Schmuck, Uhren und künstlichen Nägeln.",
      "C": "Die Hände werden nach der Desinfektion mit einem Einmaltuch abgetrocknet.",
      "D": "Die Hände sind mit Handcreme eingerieben, um die Wirkung zu verbessern."
    },
    "answer": "B",
    "explanation": "Schmuck, Uhren und künstliche Nägel erschweren die Benetzung und beherbergen Keime. Die Desinfektion erfolgt auf trockener Haut, und die Hände werden nicht abgetrocknet.",
    "id": 500
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Wodurch zeichnet sich eine S3-Leitlinie der AWMF gegenüber einer S1-Handlungsempfehlung aus?",
    "options": {
      "A": "Sie beruht auf der Erfahrung einer kleinen Expertengruppe ohne Literaturrecherche.",
      "B": "Sie beruht auf systematischer Evidenzrecherche und strukturierter Konsensfindung in einem repräsentativen Gremium.",
      "C": "Sie wird von den Krankenkassen erlassen und ist für Vertragsärzte rechtlich bindend.",
      "D": "Sie wird von einem einzelnen Fachverband verfasst und nach Ablauf eines Jahres verlängert, ohne dass eine Prüfung erfolgt."
    },
    "answer": "B",
    "explanation": "S3 bedeutet Evidenz- und Konsensbasierung mit systematischer Recherche und repräsentativer Besetzung. Eine S1-Empfehlung stammt dagegen von einer Expertengruppe, und Leitlinien sind nicht kassenrechtlich bindend.",
    "id": 501
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Wie unterscheiden sich S2k- und S2e-Leitlinien?",
    "options": {
      "A": "S2k beruht auf systematischer Evidenzrecherche, S2e auf strukturierter Konsensfindung im Gremium.",
      "B": "S2k ist für Hausärzte, S2e für Krankenhausärzte vorgesehen.",
      "C": "S2k ist eine Kurzfassung, S2e die Langfassung derselben Leitlinie.",
      "D": "S2k beruht auf strukturierter Konsensfindung, S2e auf systematischer Evidenzrecherche."
    },
    "answer": "D",
    "explanation": "Das k steht für Konsens, das e für Evidenz. Die Bezeichnungen sagen nichts über Zielgruppe oder Länge.",
    "id": 502
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was bedeutet die Formulierung soll in einer AWMF-Leitlinie bei einer Empfehlung?",
    "options": {
      "A": "Es handelt sich um eine Empfehlung der Kassenärztlichen Bundesvereinigung.",
      "B": "Es handelt sich um eine starke Empfehlung, die dem Grad A entspricht.",
      "C": "Es handelt sich um eine offene Empfehlung, die dem Grad 0 entspricht.",
      "D": "Es handelt sich um eine Empfehlung, die rechtlich bindend ist und Abweichungen verbietet."
    },
    "answer": "B",
    "explanation": "In AWMF-Leitlinien bedeutet soll eine starke Empfehlung (A), sollte eine Empfehlung (B) und kann eine offene Empfehlung (0). Rechtlich zwingend sind Leitlinien dadurch nicht.",
    "id": 503
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Wie wird eine Empfehlung mit dem Wort kann in einer AWMF-Leitlinie eingeordnet?",
    "options": {
      "A": "Als offene Empfehlung mit dem Empfehlungsgrad 0.",
      "B": "Als starke Empfehlung mit dem Empfehlungsgrad A.",
      "C": "Als Verbot einer Maßnahme mit dem Grad C.",
      "D": "Als Empfehlung mit dem Grad B für Standardsituationen."
    },
    "answer": "A",
    "explanation": "Kann kennzeichnet eine offene Empfehlung, bei der Nutzen und Schaden nicht klar überwiegen. Eine starke Empfehlung wird mit soll formuliert.",
    "id": 504
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Worin unterscheidet sich eine Leitlinie von einer Richtlinie im Sinne des Gemeinsamen Bundesausschusses?",
    "options": {
      "A": "Leitlinien gelten für Kliniken, Richtlinien des G-BA für niedergelassene Ärzte allein.",
      "B": "Leitlinien sind rechtlich verbindlich, Richtlinien des G-BA dagegen unverbindliche Empfehlungen für die Versorgung der Patienten.",
      "C": "Leitlinien und Richtlinien sind rechtlich gleichwertig und beide ohne Bindungswirkung.",
      "D": "Leitlinien sind Entscheidungshilfen ohne rechtliche Bindung, Richtlinien des G-BA sind für die Versorgung verbindlich."
    },
    "answer": "D",
    "explanation": "Leitlinien sind Orientierungshilfen mit einem Korridor für begründete Abweichung. G-BA-Richtlinien sind rechtlich verbindlich für die gesetzliche Krankenversicherung.",
    "id": 505
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Arzt weicht aus guten Gründen von einer Leitlinienempfehlung ab. Was ist richtig?",
    "options": {
      "A": "Die Abweichung ist zulässig, wenn sie fachlich begründet und dokumentiert ist.",
      "B": "Die Abweichung ist unzulässig, weil Leitlinien rechtlich bindend sind.",
      "C": "Die Abweichung ist zulässig, wenn die Ärztekammer vorher schriftlich zugestimmt hat.",
      "D": "Die Abweichung ist zulässig, sobald der Patient mündlich zugestimmt hat und nichts weiter dokumentiert wird."
    },
    "answer": "A",
    "explanation": "Leitlinien lassen im Einzelfall begründete Abweichungen zu, etwa bei Komorbidität oder Patientenwunsch. Die Gründe gehören in die Dokumentation.",
    "id": 506
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "In einer Studie sinkt das Ereignisrisiko von 20 Prozent in der Kontrollgruppe auf 15 Prozent unter Therapie. Wie hoch ist die Number Needed to Treat?",
    "options": {
      "A": "5, weil die absolute Risikoreduktion 5 Prozentpunkte beträgt und der Wert direkt übernommen wird.",
      "B": "4, weil die relative Risikoreduktion 25 Prozent beträgt.",
      "C": "20, weil die absolute Risikoreduktion 5 Prozentpunkte beträgt.",
      "D": "25, weil die relative Risikoreduktion 25 Prozent beträgt."
    },
    "answer": "C",
    "explanation": "Die NNT ist der Kehrwert der absoluten Risikoreduktion: 1 geteilt durch 0,05 ergibt 20. Die relative Risikoreduktion von 25 Prozent führt nicht direkt zur NNT.",
    "id": 507
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Die absolute Risikoreduktion einer Therapie beträgt 2 Prozentpunkte. Wie lautet die NNT?",
    "options": {
      "A": "98, weil 100 minus 2 diese Zahl ergibt.",
      "B": "50, weil 1 geteilt durch 0,02 diese Zahl ergibt.",
      "C": "2, weil die Reduktion in Prozentpunkten direkt übernommen wird.",
      "D": "20, weil 1 geteilt durch 0,05 diese Zahl ergibt."
    },
    "answer": "B",
    "explanation": "Die NNT ist 1 geteilt durch die absolute Risikoreduktion, also 1 geteilt durch 0,02 gleich 50. Die Zahl 20 ergäbe sich bei einer Reduktion von 5 Prozentpunkten.",
    "id": 508
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Das Risiko für ein Ereignis beträgt unter Therapie 6 Prozent und ohne Therapie 8 Prozent. Welche Aussage ist richtig?",
    "options": {
      "A": "Die relative Risikoreduktion liegt bei 2 Prozent, die absolute bei 25 Prozentpunkten, weil die Werte vertauscht sind.",
      "B": "Die relative Risikoreduktion liegt bei 33 Prozent, die absolute bei 6 Prozentpunkten.",
      "C": "Die relative Risikoreduktion liegt bei 25 Prozent, die absolute bei 2 Prozentpunkten.",
      "D": "Die relative und die absolute Risikoreduktion betragen jeweils 25 Prozent."
    },
    "answer": "C",
    "explanation": "Die absolute Reduktion ergibt sich aus 8 minus 6 gleich 2 Prozentpunkte. Die relative Reduktion beträgt 2 geteilt durch 8 gleich 25 Prozent.",
    "id": 509
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Medikament verursacht bei 3 von 100 Behandelten eine schwere Nebenwirkung, in der Kontrollgruppe bei 1 von 100. Wie hoch ist die Number Needed to Harm?",
    "options": {
      "A": "25.",
      "B": "100.",
      "C": "50.",
      "D": "33."
    },
    "answer": "C",
    "explanation": "Die absolute Risikozunahme beträgt 2 Prozentpunkte, der Kehrwert 1 geteilt durch 0,02 ergibt 50. Je kleiner die Zahl, desto häufiger tritt der Schaden auf.",
    "id": 510
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Test wird bei 1000 Personen eingesetzt, die Prävalenz beträgt 10 Prozent. Sensitivität 90 Prozent, Spezifität 80 Prozent. Wie viele Personen sind falsch positiv?",
    "options": {
      "A": "720 Personen, weil dies die richtig negativ getesteten Gesunden sind.",
      "B": "90 Personen, weil 90 Prozent der 100 Kranken positiv getestet werden.",
      "C": "180 Personen, weil 20 Prozent der 900 Gesunden falsch positiv sind.",
      "D": "20 Personen, weil 20 Prozent von 100 Kranken gemeint sind, nicht von den Gesunden."
    },
    "answer": "C",
    "explanation": "100 Personen sind krank und 900 gesund. Von den 900 Gesunden werden 20 Prozent, also 180, falsch positiv getestet.",
    "id": 511
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Gleicher Test wie zuvor: 1000 Personen, Prävalenz 10 Prozent, Sensitivität 90 Prozent, Spezifität 80 Prozent. Wie hoch ist der positive prädiktive Wert?",
    "options": {
      "A": "Rund 50 Prozent, weil Sensitivität und Spezifität gemittelt werden.",
      "B": "Rund 80 Prozent, weil die Spezifität den positiven prädiktiven Wert bestimmt.",
      "C": "Rund 33 Prozent, weil 90 von 270 Positiven wirklich krank sind.",
      "D": "Rund 90 Prozent, weil die Sensitivität dem positiven prädiktiven Wert entspricht."
    },
    "answer": "C",
    "explanation": "Es gibt 90 richtig und 180 falsch Positive, zusammen 270. Der positive prädiktive Wert beträgt 90 geteilt durch 270 gleich 33 Prozent.",
    "id": 512
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Wie verändert eine sinkende Prävalenz bei gleicher Sensitivität und Spezifität den positiven prädiktiven Wert?",
    "options": {
      "A": "Er entspricht dann der Sensitivität des Tests in dieser Population.",
      "B": "Er steigt, weil der Test seltener falsch negativ ausfällt.",
      "C": "Er sinkt, weil mehr falsch positive Befunde auf weniger Kranke kommen.",
      "D": "Er bleibt gleich, weil er allein von Sensitivität und Spezifität abhängt."
    },
    "answer": "C",
    "explanation": "Der PPV hängt von der Prävalenz ab. Bei seltener Erkrankung steigt der Anteil falsch positiver Ergebnisse, daher sinkt der PPV.",
    "id": 513
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Test hat eine Sensitivität von 95 Prozent und eine Spezifität von 50 Prozent. Welche Aussage ist am ehesten richtig?",
    "options": {
      "A": "Ein negatives Ergebnis schließt die Erkrankung gut aus, ein positives ist wenig beweisend.",
      "B": "Der Test ist für Screening ungeeignet, weil die Sensitivität zu hoch ist.",
      "C": "Beide Ergebnisse sind gleich aussagekräftig, weil die Werte sich ausgleichen.",
      "D": "Ein positives Ergebnis sichert die Erkrankung, ein negatives ist wenig aussagekräftig, weil die Spezifität hoch ist."
    },
    "answer": "A",
    "explanation": "Hohe Sensitivität macht ein negatives Ergebnis verlässlich (SnNout). Niedrige Spezifität erzeugt viele falsch positive Befunde.",
    "id": 514
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Test hat Sensitivität 90 Prozent und Spezifität 80 Prozent. Wie hoch ist der positive Likelihood-Quotient?",
    "options": {
      "A": "4,5.",
      "B": "0,125.",
      "C": "1,1.",
      "D": "9,0."
    },
    "answer": "A",
    "explanation": "LR plus ist Sensitivität geteilt durch (1 minus Spezifität): 0,9 geteilt durch 0,2 ergibt 4,5.",
    "id": 515
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "In einer Fall-Kontroll-Studie hatten 20 von 100 Fällen und 10 von 100 Kontrollen die Exposition. Wie hoch ist die Odds Ratio?",
    "options": {
      "A": "Rund 2,25, weil 20 mal 90 geteilt durch 80 mal 10 diesen Wert ergibt.",
      "B": "Rund 10,0, weil die Zahl der Kontrollen mit der Fallzahl multipliziert wurde.",
      "C": "Rund 0,44, weil Zähler und Nenner der Odds Ratio vertauscht wurden.",
      "D": "Rund 2,0, weil die Anteile 20 Prozent und 10 Prozent direkt als Verhältnis genommen wurden."
    },
    "answer": "A",
    "explanation": "Odds bei Fällen: 20 zu 80, also 0,25. Odds bei Kontrollen: 10 zu 90, also 0,111. Das Verhältnis beträgt 2,25.",
    "id": 516
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "In einer Kohortenstudie erkranken 30 von 100 Exponierten und 15 von 100 Nichtexponierten. Wie hoch ist das relative Risiko?",
    "options": {
      "A": "1,5, weil die Risikodifferenz zum Risiko der Nichtexponierten addiert wird.",
      "B": "0,5, weil Nenner und Zähler des Risikoverhältnisses vertauscht wurden.",
      "C": "2,0, weil 0,30 geteilt durch 0,15 diesen Wert ergibt.",
      "D": "15, weil die Differenz der Risiken in Prozentpunkten angegeben wird."
    },
    "answer": "C",
    "explanation": "Das relative Risiko ist das Risiko der Exponierten geteilt durch das der Nichtexponierten: 0,30 geteilt durch 0,15 gleich 2,0.",
    "id": 517
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Hazard Ratio von 0,80 mit einem 95-Prozent-Konfidenzintervall von 0,65 bis 0,98 wird berichtet. Welche Aussage trifft zu?",
    "options": {
      "A": "Der Effekt ist nicht signifikant, weil das Intervall breiter als 0,3 ist.",
      "B": "Der Effekt ist statistisch signifikant, weil das Intervall die 1 nicht einschließt.",
      "C": "Der Effekt ist nicht beurteilbar, weil Hazard Ratios kein Konfidenzintervall besitzen.",
      "D": "Der Effekt ist signifikant, weil der Wert 0,80 unter 1 liegt und das Intervall bedeutungslos ist."
    },
    "answer": "B",
    "explanation": "Schließt ein Konfidenzintervall für ein Verhältnismaß die 1 aus, ist der Effekt bei dem gewählten Niveau signifikant. Hier liegt das Intervall vollständig unter 1.",
    "id": 518
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Studienergebnis lautet relatives Risiko 0,85 mit Konfidenzintervall 0,60 bis 1,20. Wie ist es zu bewerten?",
    "options": {
      "A": "Das Ergebnis ist nicht signifikant, weil das Intervall die 1 einschließt.",
      "B": "Das Ergebnis ist signifikant, weil das Intervall symmetrisch um 0,9 liegt.",
      "C": "Das Ergebnis ist signifikant, weil der Punktschätzer unter 1 liegt.",
      "D": "Das Ergebnis beweist die Wirkungslosigkeit der Therapie."
    },
    "answer": "A",
    "explanation": "Die 1 liegt im Intervall, daher ist ein Effekt in Richtung Nutzen nicht gesichert, ein Schaden aber auch nicht ausgeschlossen. Nicht signifikant bedeutet nicht, dass die Wirkungslosigkeit bewiesen wäre.",
    "id": 519
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was bedeutet ein p-Wert von 0,03 in einer randomisierten Studie?",
    "options": {
      "A": "Die Wahrscheinlichkeit, dass die Nullhypothese wahr ist, beträgt 3 Prozent.",
      "B": "Die Wahrscheinlichkeit, dass die Therapie wirkt, beträgt 97 Prozent.",
      "C": "Die Therapie wirkt bei 3 Prozent der Behandelten, die zusätzlich zur Standardtherapie eine Wirkung zeigen.",
      "D": "Unter der Annahme, dass kein Effekt besteht, treten so extreme oder extremere Ergebnisse in etwa 3 Prozent der Fälle auf."
    },
    "answer": "D",
    "explanation": "Der p-Wert ist eine bedingte Wahrscheinlichkeit unter der Nullhypothese. Er gibt weder die Wirksamkeit noch die Wahrscheinlichkeit der Hypothese selbst an.",
    "id": 520
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was ist der Hauptzweck der Randomisierung in einer klinischen Studie?",
    "options": {
      "A": "Die Studie erreicht eine höhere Fallzahl als eine Beobachtungsstudie.",
      "B": "Die Ergebnisse lassen sich ohne weitere Prüfung auf Patienten übertragen, die nicht an der Studie teilgenommen haben und anders sind.",
      "C": "Bekannte und unbekannte Einflussgrößen werden zufällig auf die Gruppen verteilt, sodass Störfaktoren ausgeglichen werden.",
      "D": "Die Teilnehmenden erfahren nicht, welche Behandlung sie erhalten."
    },
    "answer": "C",
    "explanation": "Randomisierung verteilt Confounder zufällig und verbessert die interne Validität. Das Verbergen der Behandlung ist Verblindung, und Übertragbarkeit ist die externe Validität.",
    "id": 521
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was beschreibt Selektionsbias?",
    "options": {
      "A": "Systematische Unterschiede zwischen den Gruppen entstehen durch die Auswahl oder Zuteilung der Teilnehmenden.",
      "B": "Durch Früherkennung erscheint die Überlebenszeit scheinbar länger.",
      "C": "Teilnehmende erinnern sich unterschiedlich gut an frühere Expositionen, wenn sie rückblickend befragt werden.",
      "D": "Studien mit negativem Ergebnis werden seltener veröffentlicht."
    },
    "answer": "A",
    "explanation": "Selektionsbias betrifft die Zusammensetzung der Gruppen. Erinnerungsfehler heißen Recall-Bias, Früherkennungseffekte Lead-Time-Bias, und das Fehlen negativer Studien ist Publikationsbias.",
    "id": 522
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Screening entdeckt eine Krebserkrankung zwei Jahre früher, der Tod tritt zum selben Zeitpunkt ein. Welche Verzerrung ist dafür verantwortlich, dass die Überlebenszeit länger erscheint?",
    "options": {
      "A": "Publikationsbias.",
      "B": "Lead-Time-Bias.",
      "C": "Recall-Bias.",
      "D": "Verblindungsbias."
    },
    "answer": "B",
    "explanation": "Lead-Time-Bias entsteht, weil die Diagnose früher gestellt wird, ohne dass sich der Verlauf ändert. Die gemessene Überlebenszeit verlängert sich dadurch nur scheinbar.",
    "id": 523
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Eine Fall-Kontroll-Studie fragt Mütter nach Medikamenteneinnahme in der Schwangerschaft, Mütter erkrankter Kinder erinnern sich genauer. Welche Verzerrung liegt vor?",
    "options": {
      "A": "Attrition-Bias.",
      "B": "Selection-Bias bei der Randomisierung.",
      "C": "Lead-Time-Bias.",
      "D": "Recall-Bias."
    },
    "answer": "D",
    "explanation": "Unterschiedliche Erinnerung zwischen Fällen und Kontrollen ist typischer Recall-Bias. Die Studie erhebt die Exposition rückblickend und ist dafür anfällig.",
    "id": 524
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Welche Studienart eignet sich am besten, um seltene Erkrankungen mit mehreren möglichen Expositionen zu untersuchen?",
    "options": {
      "A": "Die prospektive Kohortenstudie mit langer Nachbeobachtung.",
      "B": "Die randomisierte kontrollierte Studie.",
      "C": "Die Querschnittsstudie.",
      "D": "Die Fall-Kontroll-Studie."
    },
    "answer": "D",
    "explanation": "Fall-Kontroll-Studien beginnen bei den Erkrankten und sind effizient bei seltenen Erkrankungen. Kohortenstudien wären dafür sehr groß und lang.",
    "id": 525
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was misst eine Querschnittsstudie primär?",
    "options": {
      "A": "Die Odds Ratio zwischen Fällen und Kontrollen.",
      "B": "Die Wirkung einer Intervention im Vergleich mit Placebo.",
      "C": "Die Prävalenz eines Merkmals zu einem bestimmten Zeitpunkt.",
      "D": "Die Inzidenz über viele Jahre in einer festen Gruppe von Patienten."
    },
    "answer": "C",
    "explanation": "Querschnittsstudien erfassen Ausprägungen zu einem Zeitpunkt und liefern Prävalenzen. Inzidenzen und Interventionseffekte benötigen Längsschnittdaten.",
    "id": 526
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Warum ist eine Intention-to-treat-Analyse in einer randomisierten Studie sinnvoll?",
    "options": {
      "A": "Sie vergleicht die Patienten, die das Protokoll korrekt befolgt haben, und wertet deren Ergebnisse getrennt aus.",
      "B": "Sie analysiert die Teilnehmenden in der Gruppe, in die sie randomisiert wurden, und erhält so die Vergleichbarkeit.",
      "C": "Sie analysiert die Teilnehmenden nach der tatsächlich erhaltenen Behandlung.",
      "D": "Sie schließt Patienten aus, die die Therapie abgebrochen haben, um den Effekt zu verstärken und die Auswertung zu vereinfachen."
    },
    "answer": "B",
    "explanation": "Die Analyse nach Randomisierung erhält die durch Zufall erzeugte Gleichheit der Gruppen. Per-Protocol-Analysen können dagegen Verzerrungen erzeugen.",
    "id": 527
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was ist ein Surrogatendpunkt?",
    "options": {
      "A": "Ein Laborwert oder Messwert, der stellvertretend für ein patientenrelevantes Ereignis erhoben wird.",
      "B": "Ein Endpunkt, der von einem Prüfarzt subjektiv bewertet wird.",
      "C": "Ein Endpunkt, der bei Subgruppen ausgewertet wird, die erst nach der Studie festgelegt wurden.",
      "D": "Ein Endpunkt, der aus Patientensicht am wichtigsten ist, etwa Tod."
    },
    "answer": "A",
    "explanation": "Surrogate wie Blutdruck, LDL oder HbA1c ersetzen patientenrelevante Endpunkte. Ihre Verbesserung garantiert nicht, dass sich Morbidität oder Mortalität verbessern.",
    "id": 528
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Warum sind Subgruppenanalysen ohne Vorabplanung mit Vorsicht zu interpretieren?",
    "options": {
      "A": "Weil Subgruppen kleiner sind als die Gesamtgruppe und daher keine Aussage zulassen, die über Zufall hinausgeht.",
      "B": "Weil die Randomisierung innerhalb einer Subgruppe aufgehoben wird.",
      "C": "Bei vielen Vergleichen steigt die Wahrscheinlichkeit zufällig positiver Ergebnisse, das Problem multipler Testung.",
      "D": "Weil Subgruppen in Leitlinien nicht berücksichtigt werden dürfen."
    },
    "answer": "C",
    "explanation": "Jeder zusätzliche Test erhöht das Risiko eines Zufallsbefundes. Vorab festgelegte Subgruppen sind aussagekräftiger als nachträgliche.",
    "id": 529
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Eine Studie hat die Power von 80 Prozent. Was bedeutet das?",
    "options": {
      "A": "Die Studie ist zu 80 Prozent frei von Verzerrungen.",
      "B": "Bei Vorliegen des angenommenen Effekts wird er mit einer Wahrscheinlichkeit von 80 Prozent entdeckt.",
      "C": "Der gefundene Effekt tritt bei 80 Prozent der Patienten auf, die an der Studie teilgenommen haben.",
      "D": "Die Wahrscheinlichkeit eines Fehlers erster Art beträgt 80 Prozent."
    },
    "answer": "B",
    "explanation": "Die Power ist die Wahrscheinlichkeit, einen tatsächlich vorhandenen Effekt nachzuweisen. Sie betrifft den Fehler zweiter Art, nicht Verzerrung oder Anteil Betroffener.",
    "id": 530
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was beschreibt der Fehler zweiter Art in der Statistik?",
    "options": {
      "A": "Ein Konfidenzintervall wird falsch berechnet.",
      "B": "Ein tatsächlich vorhandener Effekt wird nicht erkannt, die Nullhypothese wird fälschlich beibehalten.",
      "C": "Ein nicht vorhandener Effekt wird fälschlich als signifikant gewertet, obwohl er rein zufällig entstanden ist.",
      "D": "Ein Messwert wird durch einen Gerätefehler verfälscht."
    },
    "answer": "B",
    "explanation": "Der Fehler zweiter Art ist ein falsch negatives Studienergebnis. Der Fehler erster Art wäre ein falsch positives Ergebnis.",
    "id": 531
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Funnel-Plot einer Metaanalyse ist asymmetrisch, kleine negative Studien fehlen. Woran ist am ehesten zu denken?",
    "options": {
      "A": "An einen möglichen Publikationsbias.",
      "B": "An einen Fehler der Randomisierung in den Einzelstudien.",
      "C": "An eine zu hohe Power der Studien.",
      "D": "An eine fehlerhafte Verblindung der Auswerter."
    },
    "answer": "A",
    "explanation": "Asymmetrie im Funnel-Plot deutet auf fehlende kleine Studien mit negativem Ergebnis hin. Das ist ein typischer Hinweis auf Publikationsbias.",
    "id": 532
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was sagt ein hoher I-Quadrat-Wert in einer Metaanalyse aus?",
    "options": {
      "A": "Die Effektstärke liegt über der Signifikanzgrenze.",
      "B": "Die Studien sind verzerrungsfrei und gut vergleichbar, sodass ein gemeinsamer Schätzer möglich ist.",
      "C": "Die Studien sind besonders groß und das Ergebnis präzise.",
      "D": "Die Ergebnisse der Einzelstudien unterscheiden sich stark, die Heterogenität ist hoch."
    },
    "answer": "D",
    "explanation": "I-Quadrat beschreibt den Anteil der Variabilität, der nicht zufällig erklärbar ist. Hohe Werte erschweren die Bildung eines gemeinsamen Schätzers.",
    "id": 533
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Welche Bedeutung hat die Initiative Klug entscheiden der DGIM im Rahmen von Choosing Wisely?",
    "options": {
      "A": "Sie führt Zertifizierungen für Krankenhäuser durch und vergibt Qualitätssiegel für Fachabteilungen.",
      "B": "Sie benennt Untersuchungen und Behandlungen, die vermieden werden sollen, weil sie wenig nutzen oder schaden.",
      "C": "Sie gibt Empfehlungen, möglichst viele Untersuchungen durchzuführen.",
      "D": "Sie legt verbindliche Preise für ärztliche Leistungen fest."
    },
    "answer": "B",
    "explanation": "Klug entscheiden wendet das Prinzip von Choosing Wisely an und fördert Über- und Unterversorgungsvermeidung. Sie ist keine Preis- oder Zertifizierungsinstanz.",
    "id": 534
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was kennzeichnet eine Nationale VersorgungsLeitlinie?",
    "options": {
      "A": "Sie wird von der Pharmaindustrie finanziert und redigiert.",
      "B": "Sie wird von einer einzelnen Landesärztekammer herausgegeben.",
      "C": "Sie wird vom Gemeinsamen Bundesausschuss als verbindliche Richtlinie erlassen und von den Kassen umgesetzt.",
      "D": "Sie wird gemeinsam von Bundesärztekammer, Kassenärztlicher Bundesvereinigung und AWMF für häufige Erkrankungen getragen."
    },
    "answer": "D",
    "explanation": "Nationale VersorgungsLeitlinien sind S3-Leitlinien zu Volkskrankheiten, getragen von Ärzteschaft und AWMF. Rechtlich verbindlich sind sie nicht.",
    "id": 535
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Welche Bedeutung haben Interessenkonflikte bei der Erstellung von Leitlinien?",
    "options": {
      "A": "Sie sind offenzulegen und zu bewerten, damit Empfehlungen nicht durch wirtschaftliche Interessen verzerrt werden.",
      "B": "Sie sind bei klinischen Studien relevant, nicht aber bei Leitlinien, weil diese rein wissenschaftlich und ohne wirtschaftliche Beteiligung entstehen.",
      "C": "Sie sind unbedeutend, solange die Autoren Fachärzte sind.",
      "D": "Sie führen dazu, dass die Leitlinie rechtlich unwirksam wird."
    },
    "answer": "A",
    "explanation": "Transparenz über Interessenkonflikte gehört zur Methodik von Leitlinien. Sie führen nicht zur Unwirksamkeit, müssen aber bewertet und ggf. durch Stimmenthaltung berücksichtigt werden.",
    "id": 536
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Wie lange gilt eine AWMF-Leitlinie in der Regel, bevor eine Überprüfung nötig ist?",
    "options": {
      "A": "Etwa fünf Jahre, danach muss sie aktualisiert oder abgelaufen gekennzeichnet werden.",
      "B": "Unbefristet, solange der Fachverband nicht widerspricht.",
      "C": "Ein Jahr, danach verfällt sie ohne Überprüfung.",
      "D": "Zehn Jahre, danach wird sie ohne Prüfung verlängert, solange keine neue Studie erscheint."
    },
    "answer": "A",
    "explanation": "AWMF-Leitlinien haben eine begrenzte Gültigkeit und werden regelmäßig überprüft. Typisch sind fünf Jahre, bei neuer Evidenz kann früher aktualisiert werden.",
    "id": 537
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Patient lehnt eine leitliniengerechte Therapie nach ausführlicher Aufklärung ab. Was ist das richtige Vorgehen?",
    "options": {
      "A": "Die Dokumentation unterlassen, weil nichts durchgeführt wurde.",
      "B": "Den Patienten aus der Behandlung entlassen, weil er der Leitlinie nicht folgt.",
      "C": "Die Behandlung gegen den Willen durchführen, weil die Leitlinie bindend ist und Ablehnung nicht zulässig sei.",
      "D": "Die Entscheidung respektieren, Alternativen anbieten und Aufklärung sowie Ablehnung dokumentieren."
    },
    "answer": "D",
    "explanation": "Der informierte Wille des einwilligungsfähigen Patienten hat Vorrang vor der Leitlinie. Aufklärung und Ablehnung sind zu dokumentieren, Alternativen anzubieten.",
    "id": 538
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was bedeutet Shared Decision Making?",
    "options": {
      "A": "Der Arzt entscheidet allein auf Grundlage der Leitlinie und informiert den Patienten nachträglich.",
      "B": "Arzt und Patient treffen die Entscheidung gemeinsam auf Grundlage von Evidenz und Patientenpräferenzen.",
      "C": "Der Patient entscheidet allein, der Arzt nimmt sich zurück.",
      "D": "Das Team entscheidet in der Visite, der Patient wird nicht einbezogen."
    },
    "answer": "B",
    "explanation": "Geteilte Entscheidungsfindung verbindet ärztliche Expertise mit den Werten und Zielen des Patienten. Sie ist weder paternalistisch noch rein informierend.",
    "id": 539
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was bedeutet Verblindung in einer klinischen Studie?",
    "options": {
      "A": "Die Studie wird ohne Ethikvotum durchgeführt, damit keine Verzögerung entsteht.",
      "B": "Die Ergebnisse werden erst nach fünf Jahren veröffentlicht.",
      "C": "Teilnehmende, Behandelnde oder Auswertende wissen nicht, welche Behandlung zugeteilt wurde.",
      "D": "Die Teilnehmenden werden zufällig den Gruppen zugeordnet."
    },
    "answer": "C",
    "explanation": "Verblindung verhindert Erwartungs- und Beobachtungsverzerrungen. Die Zufallszuteilung ist die Randomisierung.",
    "id": 540
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Eine große Beobachtungsstudie zeigt, dass Kaffeetrinker seltener erkranken. Was begrenzt die Aussage über Ursache und Wirkung am stärksten?",
    "options": {
      "A": "Die Randomisierung, weil sie bei Beobachtungsstudien aufgrund fehlender Kontrollgruppen fehlerhaft ist.",
      "B": "Confounding, weil Kaffeetrinker sich in anderen Merkmalen unterscheiden können.",
      "C": "Die Power, weil große Studien zu viel Power besitzen.",
      "D": "Die Verblindung, weil Kaffee riecht."
    },
    "answer": "B",
    "explanation": "Beobachtungsstudien sind anfällig für Störfaktoren, die mit Exposition und Erkrankung zusammenhängen. Kausale Schlüsse sind daher begrenzt.",
    "id": 541
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Welche Aussage zur Evidenzqualität im GRADE-System ist richtig?",
    "options": {
      "A": "Die Evidenzqualität hängt allein von der Größe der Studie ab.",
      "B": "Studien starten mit moderater Qualität, die Einstufung ist unveränderlich.",
      "C": "Randomisierte Studien starten mit hoher Qualität, Beobachtungsstudien mit niedriger, Abwertung und Aufwertung sind möglich.",
      "D": "Beobachtungsstudien starten mit hoher Qualität, randomisierte Studien mit niedriger, eine Einstufung ist nicht vorgesehen."
    },
    "answer": "C",
    "explanation": "GRADE bewertet Studien nach Design und passt die Qualität anhand von Risiko für Verzerrung, Inkonsistenz, Indirektheit, Impräzision und Publikationsbias an.",
    "id": 542
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Hausarzt hat einen 80-jährigen Patienten mit Multimorbidität und einer Leitlinie, die für jüngere Patienten gilt. Wie geht er richtig vor?",
    "options": {
      "A": "Die Entscheidung der Kasse überlassen, die den Leitlinienstatus prüft.",
      "B": "Die Leitlinie als Orientierung nutzen, Nutzen und Schaden individuell abwägen und das Vorgehen begründen.",
      "C": "Die Leitlinie ignorieren, weil sie für ältere Patienten nicht gilt.",
      "D": "Die Leitlinie unverändert anwenden, da sie Alter nicht berücksichtigen darf, und Abweichungen vermeiden."
    },
    "answer": "B",
    "explanation": "Leitlinien beruhen oft auf Studien mit jüngeren und gesünderen Patienten. Bei Multimorbidität ist eine individuelle Abwägung nötig, die dokumentiert wird.",
    "id": 543
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Test hat eine Fläche unter der ROC-Kurve von 0,5. Was bedeutet das?",
    "options": {
      "A": "Der Test ist bei hoher Prävalenz brauchbar.",
      "B": "Der Test ist perfekt und trennt Kranke von Gesunden ohne Fehler.",
      "C": "Der Test hat eine Sensitivität von 50 Prozent und eine Spezifität von 100 Prozent.",
      "D": "Der Test unterscheidet nicht besser als der Zufall zwischen Kranken und Gesunden."
    },
    "answer": "D",
    "explanation": "Eine AUC von 0,5 entspricht der Diagonale und damit dem Zufall. Ein perfekter Test hätte 1,0.",
    "id": 544
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Was versteht man unter einer Non-Inferiority-Studie?",
    "options": {
      "A": "Sie prüft, ob eine Therapie in den Subgruppen der Studie gleich stark wirkt.",
      "B": "Sie prüft, ob eine Studie frei von Bias ist.",
      "C": "Sie prüft, ob eine neue Therapie besser wirkt als Placebo.",
      "D": "Sie prüft, ob eine neue Therapie nicht wesentlich schlechter wirkt als die Standardtherapie."
    },
    "answer": "D",
    "explanation": "Bei Non-Inferiority wird eine vorab festgelegte Toleranzgrenze verwendet. Vorteile der neuen Therapie liegen dann oft in Nebenwirkungen, Kosten oder Anwendung.",
    "id": 545
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Welche Folge hat eine hohe Zahl an Studienabbrechern ohne Erklärung für die Aussagekraft der Studie?",
    "options": {
      "A": "Es droht Attrition-Bias, der die Ergebnisse verzerren kann.",
      "B": "Es entsteht ein Gewinn an Power, weil weniger Daten ausgewertet werden.",
      "C": "Es droht Recall-Bias, weil sich Abbrecher an nichts erinnern.",
      "D": "Es droht Lead-Time-Bias, weil die Diagnose früher gestellt wird."
    },
    "answer": "A",
    "explanation": "Systematische Ausfälle verändern die Gruppenzusammensetzung und schwächen die Aussage. Man spricht von Attrition-Bias.",
    "id": 546
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Welche der folgenden Aussagen zu Choosing Wisely ist falsch?",
    "options": {
      "A": "Die Initiative unterstützt gemeinsame Entscheidungen von Ärzten und Patienten.",
      "B": "Die Initiative benennt Maßnahmen mit geringem Nutzen, die hinterfragt werden sollen, um Über- und Fehlversorgung zu begrenzen.",
      "C": "Die Initiative wurde von ärztlichen Fachgesellschaften getragen.",
      "D": "Die Initiative verlangt, jede verfügbare Untersuchung durchzuführen, um nichts zu übersehen."
    },
    "answer": "D",
    "explanation": "Choosing Wisely will unnötige Diagnostik und Therapie vermeiden. Die Forderung, jede Untersuchung durchzuführen, widerspricht dem Ansatz.",
    "id": 547
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Ein Studienautor berichtet nur die relative Risikoreduktion von 50 Prozent. Welche zusätzliche Angabe ist für die Einschätzung am wichtigsten?",
    "options": {
      "A": "Die Anzahl der Autoren der Veröffentlichung.",
      "B": "Die absolute Risikoreduktion oder die Basisrisiken in beiden Gruppen.",
      "C": "Der Name der Zeitschrift, in der die Studie erschienen ist.",
      "D": "Die Dauer der Förderung durch den Auftraggeber."
    },
    "answer": "B",
    "explanation": "Relative Maße ohne Basisrisiko überschätzen leicht den Nutzen. Erst die absoluten Zahlen zeigen die Größenordnung der Wirkung.",
    "id": 548
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Wie verhält sich der negative prädiktive Wert, wenn die Prävalenz einer Erkrankung steigt?",
    "options": {
      "A": "Er steigt, weil mehr Gesunde richtig als gesund erkannt werden.",
      "B": "Er entspricht der Sensitivität des Tests.",
      "C": "Er bleibt gleich, weil er von der Spezifität abhängt.",
      "D": "Er sinkt, weil mehr kranke Personen fälschlich negativ getestet werden."
    },
    "answer": "D",
    "explanation": "Mit steigender Prävalenz steigt der Anteil falsch negativer Ergebnisse unter den negativen Befunden. Der negative prädiktive Wert fällt daher.",
    "id": 549
  },
  {
    "domain": "leitlinien_evidenz",
    "question": "Wofür steht das Akronym PICO bei der Formulierung einer klinischen Frage?",
    "options": {
      "A": "Patient, Intervention, Vergleich (Comparison) und Outcome.",
      "B": "Placebo, Intervention, Kontrolle und Ordnung der Studien.",
      "C": "Patient, Indikation, Compliance und Ort der Behandlung.",
      "D": "Prävalenz, Inzidenz, Kohorte und Odds als Kennzahlen."
    },
    "answer": "A",
    "explanation": "PICO strukturiert eine Fragestellung für die Literatursuche: Patient oder Problem, Intervention, Comparison (Vergleich) und Outcome (Ergebnis).",
    "id": 550
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine 84-jährige Patientin nimmt zehn Medikamente, darunter Amitriptylin und Zolpidem, und stürzt wiederholt. Welche Liste hilft in Deutschland, ungeeignete Medikamente im Alter zu erkennen?",
    "options": {
      "A": "Die Rote Liste, die Fertigarzneimittel nach Herstellern und Preisgruppen für die Verordnung ordnet",
      "B": "Die ATC-Klassifikation, die Wirkstoffe nach Organsystem und chemischer Gruppe einteilt",
      "C": "Die Arzneimittel-Richtlinie des G-BA, die Zuzahlungsbefreiungen für ältere Versicherte regelt",
      "D": "Die PRISCUS-2.0-Liste, die potenziell ungeeignete Wirkstoffe für ältere Menschen mit Alternativen benennt"
    },
    "answer": "D",
    "explanation": "PRISCUS 2.0 nennt Wirkstoffe mit ungünstigem Nutzen-Risiko-Verhältnis im Alter samt Alternativen. Rote Liste, G-BA-Richtlinie und ATC-Klassifikation dienen anderen Zwecken und bewerten die Eignung im Alter nicht.",
    "id": 551
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Bei der stationären Aufnahme eines multimorbiden Patienten ist die Hausmedikation unklar. Welches Vorgehen liefert die zuverlässigste Medikationsanamnese?",
    "options": {
      "A": "Die Medikation nach den Leitlinien der Hauptdiagnose neu ansetzen und die Hausmedikation pausieren",
      "B": "Die Medikation aus dem letzten Entlassbrief des Krankenhauses ohne weitere Rückfrage fortführen",
      "C": "Die Angaben des Patienten übernehmen, weil er seine Tabletten am besten kennt und selbst einnimmt",
      "D": "Mehrere Quellen abgleichen (Patient, Angehörige, Hausarzt, Apotheke, Plan) und Abweichungen klären"
    },
    "answer": "D",
    "explanation": "Ein strukturierter Medikationsabgleich nutzt mehrere unabhängige Quellen, weil jede einzelne Lücken oder Fehler enthalten kann. Alte Arztbriefe und Patientenangaben allein sind unvollständig, ein Neuansatz verliert wichtige Dauermedikation.",
    "id": 552
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ab welcher Medikamentenzahl haben gesetzlich Versicherte nach § 31a SGB V Anspruch auf einen bundeseinheitlichen Medikationsplan?",
    "options": {
      "A": "Bei jedem Versicherten ab dem 65. Lebensjahr, sobald ein Dauerrezept ausgestellt wird",
      "B": "Bei gleichzeitiger Anwendung von mindestens fünf verschreibungspflichtigen Arzneimitteln aller Darreichungsformen",
      "C": "Bei mindestens drei zulasten der GKV verordneten, systemisch wirkenden Arzneimitteln",
      "D": "Bei gleichzeitiger Anwendung von mindestens acht Arzneimitteln, auch wenn sie rezeptfrei erworben wurden"
    },
    "answer": "C",
    "explanation": "Der Anspruch besteht bei mindestens drei gleichzeitig verordneten, systemisch wirkenden Arzneimitteln. Die Altersgrenze und die höheren Zahlen sind falsch, der Plan erfasst die zulasten der GKV verordnete Medikation.",
    "id": 553
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient unter Simvastatin 40 mg erhält wegen einer Pneumonie Clarithromycin. Zwei Wochen später klagt er über Muskelschmerzen, die CK ist stark erhöht. Welcher Mechanismus erklärt das?",
    "options": {
      "A": "Clarithromycin hemmt die Gallensäureaufnahme in der Leber, sodass Simvastatin im Darm kaum rückresorbiert wird",
      "B": "Clarithromycin hemmt CYP3A4, der Simvastatinspiegel steigt, und das Risiko einer Rhabdomyolyse nimmt zu",
      "C": "Clarithromycin verdrängt Simvastatin aus der Plasmaeiweißbindung, wodurch die renale Ausscheidung stark sinkt",
      "D": "Clarithromycin induziert CYP3A4, der Simvastatinspiegel fällt, und die Muskeln werden durch Cholesterin geschädigt"
    },
    "answer": "B",
    "explanation": "Makrolide wie Clarithromycin hemmen CYP3A4, den Hauptabbauweg von Simvastatin. Der höhere Spiegel begünstigt Myopathie bis Rhabdomyolyse, deshalb wird die Statintherapie während der Antibiotikagabe pausiert oder umgestellt.",
    "id": 554
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Citalopram 40 mg und Vorhofflimmern erhält Levofloxacin. Im EKG zeigt sich ein QTc von 510 ms. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Kalium auf Werte oberhalb des Normbereichs anheben und beide Medikamente in der Dosis halbieren",
      "B": "Levofloxacin ersetzen, Kalium und Magnesium kontrollieren und ausgleichen und das EKG engmaschig überwachen",
      "C": "Citalopram auf 60 mg steigern, damit die Wirkung auf die Herzfrequenz die Verlängerung ausgleicht",
      "D": "Beide Medikamente beibehalten und den QTc nach einer Woche erneut kontrollieren, weil der Wert tolerabel ist"
    },
    "answer": "B",
    "explanation": "Ein QTc über 500 ms erhöht das Risiko für Torsade-de-pointes-Tachykardien. Der zusätzliche QT-verlängernde Auslöser wird ersetzt, Elektrolytstörungen werden ausgeglichen und das EKG wird überwacht.",
    "id": 555
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine 79-jährige Patientin nimmt Metformin 1000 mg zweimal täglich, die eGFR beträgt aktuell 24 ml/min. Was ist die richtige Konsequenz?",
    "options": {
      "A": "Metformin absetzen, da unter 30 ml/min eine Kontraindikation besteht",
      "B": "Metformin mit einem Sulfonylharnstoff kombinieren, damit die Metformindosis halbiert werden kann",
      "C": "Metformin auf 500 mg zweimal täglich reduzieren und die Niere in einem Jahr erneut kontrollieren",
      "D": "Metformin beibehalten, weil Laktatazidosen bei Typ-2-Diabetes unter Metformin nicht beschrieben sind"
    },
    "answer": "A",
    "explanation": "Metformin wird renal eliminiert und kumuliert bei stark eingeschränkter Nierenfunktion. Unter 30 ml/min ist es kontraindiziert, eine Dosisreduktion gilt erst für den Bereich zwischen 30 und 45 ml/min.",
    "id": 556
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein 83-jähriger Patient (58 kg, Kreatinin 1,2 mg/dl) mit Vorhofflimmern soll Apixaban erhalten. Welche Dosierung ist laut Fachinformation richtig?",
    "options": {
      "A": "5 mg zweimal täglich, weil das Serumkreatinin unter 1,5 mg/dl liegt und damit keine Reduktion erlaubt ist",
      "B": "2,5 mg zweimal täglich, weil Alter über 79 Jahre und Körpergewicht bis 60 kg zwei Reduktionskriterien erfüllen",
      "C": "2,5 mg einmal täglich, weil bei Patienten über 75 Jahren die Dosis halbiert und die Gabe gestreckt wird",
      "D": "10 mg zweimal täglich, weil ältere Patienten mit niedrigem Gewicht eine höhere Initialdosis benötigen"
    },
    "answer": "B",
    "explanation": "Die Dosis wird auf 2,5 mg zweimal täglich reduziert, wenn mindestens zwei von drei Kriterien zutreffen: Alter ab 80 Jahren, Gewicht bis 60 kg, Kreatinin ab 1,5 mg/dl. Hier sind zwei Kriterien erfüllt.",
    "id": 557
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein 80-jähriger Mann (70 kg, Kreatinin 1,4 mg/dl) soll ein DOAK erhalten. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault ungefähr (Formel: (140 minus Alter) mal Gewicht geteilt durch 72 mal Kreatinin)?",
    "options": {
      "A": "Etwa 25 ml/min",
      "B": "Etwa 33 ml/min",
      "C": "Etwa 58 ml/min",
      "D": "Etwa 42 ml/min"
    },
    "answer": "D",
    "explanation": "Rechnung: (140 minus 80) mal 70 ergibt 4200, geteilt durch 72 mal 1,4, also 100,8. Das Ergebnis liegt bei rund 42 ml/min. Für die DOAK-Dosierung wird die Cockcroft-Gault-Clearance herangezogen, nicht die eGFR.",
    "id": 558
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient unter Phenprocoumon bekommt wegen einer Harnwegsinfektion Cotrimoxazol. Welche Folge ist zu erwarten?",
    "options": {
      "A": "Die INR fällt, weil Cotrimoxazol die Synthese der Gerinnungsfaktoren in der Leber steigert",
      "B": "Die INR steigt, deshalb sind engmaschige Kontrollen und gegebenenfalls eine Dosisanpassung nötig",
      "C": "Die Thrombozytenzahl fällt, während die INR unbeeinflusst bleibt und die Dosis gleich bleiben kann",
      "D": "Die INR bleibt unverändert, weil Cotrimoxazol keine Wirkung auf den Metabolismus von Cumarinen hat"
    },
    "answer": "B",
    "explanation": "Cotrimoxazol hemmt den Abbau von Phenprocoumon über CYP2C9 und verdrängt es aus der Eiweißbindung. Die INR steigt und das Blutungsrisiko nimmt zu, daher wird häufiger kontrolliert.",
    "id": 559
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Niereninsuffizienz (eGFR 25 ml/min) benötigt wegen Tumorschmerzen ein starkes Opioid. Welche Wahl ist am besten begründet?",
    "options": {
      "A": "Morphin in üblicher Dosierung, weil seine Metabolite problemlos über die Niere ausgeschieden werden",
      "B": "Pethidin, weil es sich rasch abbaut und seine Metabolite die Schwelle für Krampfanfälle nicht beeinflussen",
      "C": "Codein, weil es bei Niereninsuffizienz die geringste Wirkstärke und damit die größte Sicherheit bietet",
      "D": "Hydromorphon, Fentanyl oder Buprenorphin, da sie kaum renal kumulierende Metabolite bilden"
    },
    "answer": "D",
    "explanation": "Morphin bildet Morphin-6-Glucuronid und Morphin-3-Glucuronid, die bei Niereninsuffizienz kumulieren und Sedierung oder Atemdepression verursachen. Die genannten Alternativen sind besser geeignet. Pethidin und Codein sind ungünstig.",
    "id": 560
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient beginnt eine Therapie mit retardiertem Morphin. Welche Begleitmaßnahme gehört zum Therapiebeginn?",
    "options": {
      "A": "Ein Antiemetikum wird über Monate gegeben, weil Übelkeit nach Opioiden nicht abklingt",
      "B": "Ein Protonenpumpenhemmer wird verordnet, weil Opioide eine Refluxösophagitis in den meisten Fällen auslösen",
      "C": "Ein Laxans wird erst verordnet, wenn der Patient drei Tage lang keinen Stuhlgang hatte",
      "D": "Ein Laxans wird von Beginn an verordnet, da sich keine Toleranz entwickelt"
    },
    "answer": "D",
    "explanation": "Gegen die opioidinduzierte Obstipation entwickelt sich kaum Toleranz, deshalb wird prophylaktisch ein Laxans gegeben. Die Übelkeit klingt dagegen meist nach einigen Tagen ab, eine Dauergabe ist nicht üblich.",
    "id": 561
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient legt in der Apotheke ein Betäubungsmittelrezept vor, das vor zehn Tagen ausgestellt wurde. Wie ist die Rechtslage?",
    "options": {
      "A": "Das Rezept ist ungültig, weil es bereits nach drei Tagen verfällt, wenn es nicht beliefert wird",
      "B": "Das Rezept ist gültig, denn Betäubungsmittelrezepte behalten ihre Gültigkeit wie normale Rezepte vier Wochen",
      "C": "Das Rezept ist nicht mehr gültig, denn die Vorlagefrist beträgt ab Ausstellung sieben Tage",
      "D": "Das Rezept ist gültig, denn die Frist beginnt erst am Tag der ersten Vorlage in der Apotheke"
    },
    "answer": "C",
    "explanation": "Nach der Betäubungsmittel-Verschreibungsverordnung muss das Rezept innerhalb von sieben Tagen nach Ausstellung in der Apotheke vorgelegt werden. Die Vier-Wochen-Frist gilt für normale Kassenrezepte, nicht für Betäubungsmittelrezepte.",
    "id": 562
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Bei einer Patientin tritt unter einem neu zugelassenen Antidiabetikum eine unerwartete schwere Hautreaktion auf. Wohin kann der Arzt den Verdacht auf eine unerwünschte Wirkung melden?",
    "options": {
      "A": "An die Arzneimittelkommission der deutschen Ärzteschaft oder an das BfArM",
      "B": "An den Gemeinsamen Bundesausschuss, der daraufhin über die Aufnahme in die Arzneimittelrichtlinie entscheidet",
      "C": "An den Medizinischen Dienst, der die Verträglichkeit des Wirkstoffs für die Kassen bewertet",
      "D": "An die Kassenärztliche Vereinigung, die den Vorgang an den jeweiligen Hersteller weiterleitet"
    },
    "answer": "A",
    "explanation": "Verdachtsfälle werden an die AkdÄ oder die Bundesoberbehörde (BfArM, PEI) gemeldet. Die Berufsordnung verpflichtet Ärzte, Nebenwirkungen mitzuteilen. KV, Medizinischer Dienst und G-BA sind keine Meldestellen der Pharmakovigilanz.",
    "id": 563
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Arzt möchte ein Arzneimittel außerhalb der zugelassenen Indikation einsetzen und von der GKV erstatten lassen. Welche Voraussetzungen werden nach der Rechtsprechung für diesen Off-label-Use verlangt?",
    "options": {
      "A": "Schwerwiegende Erkrankung, keine zugelassene Alternative und begründete Aussicht auf Erfolg aufgrund der Datenlage",
      "B": "Das Medikament muss bereits in mindestens zehn europäischen Ländern in dieser Indikation zugelassen sein",
      "C": "Der Hersteller muss den Einsatz schriftlich bestätigen, anschließend übernimmt die Kasse die Kosten ohne weitere Prüfung",
      "D": "Eine mündliche Zustimmung des Patienten genügt, weil Ärzte in der Therapiewahl frei entscheiden"
    },
    "answer": "A",
    "explanation": "Für die Erstattung gelten strenge Kriterien: schwere Erkrankung, fehlende Alternative und eine auf Daten gestützte Erfolgsaussicht. Zusätzlich ist eine besonders sorgfältige Aufklärung nötig, weil der Patient das erhöhte Haftungsrisiko kennen sollte.",
    "id": 564
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine Frau mit Hypertonie unter Ramipril wünscht sich ein Kind und ist in der Frühschwangerschaft. Welche Umstellung ist sinnvoll?",
    "options": {
      "A": "Auf Spironolacton wechseln, weil ein Aldosteronantagonist keine Auswirkungen auf Fetus und Fruchtwasser hat",
      "B": "Ramipril absetzen und auf Methyldopa, retardiertes Nifedipin oder Labetalol wechseln",
      "C": "Ramipril beibehalten, weil eine Fetotoxizität erst nach der 36. Woche auftritt und früher unbedeutend ist",
      "D": "Auf Candesartan wechseln, weil Sartane im Gegensatz zu ACE-Hemmern in der Schwangerschaft unbedenklich sind"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer und Sartane schädigen im zweiten und dritten Trimenon die fetale Niere und können Oligohydramnie verursachen. In der Schwangerschaft gelten Methyldopa, Nifedipin und Labetalol als bewährte Mittel.",
    "id": 565
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine stillende Mutter benötigt ein neues Antibiotikum und fragt nach der Verträglichkeit für ihr Kind. Welche Informationsquelle ist für Schwangerschaft und Stillzeit besonders geeignet?",
    "options": {
      "A": "Die Packungsbeilage des Herstellers, weil sie die verbindliche Risikobewertung durch das BfArM enthält",
      "B": "Die Arzneimittel-Richtlinie des G-BA, die Medikamente nach Schwangerschaftsverträglichkeit sortiert",
      "C": "Embryotox, das Beratungszentrum für Embryonaltoxikologie in Berlin mit Wirkstoffbewertungen",
      "D": "Die Rote Liste, die für jedes Präparat eine verbindliche Unbedenklichkeitsbescheinigung enthält"
    },
    "answer": "C",
    "explanation": "Embryotox bewertet Arzneimittel für Schwangerschaft und Stillzeit anhand von Fallserien und Studien. Beipackzettel formulieren oft pauschal vorsichtig und sind für die individuelle Beratung weniger hilfreich.",
    "id": 566
  },
  {
    "domain": "pharmakologie_amts",
    "question": "In der FORTA-Klassifikation wird ein Wirkstoff als Klasse D eingestuft. Was bedeutet das für die Verordnung bei älteren Patienten?",
    "options": {
      "A": "Der Wirkstoff ist für die Indikation unverzichtbar und hat im Alter einen eindeutig nachgewiesenen Nutzen",
      "B": "Der Wirkstoff gehört zu den Reservemitteln der Fachärzte der jeweiligen Disziplin",
      "C": "Der Wirkstoff sollte vermieden werden, da das Nutzen-Risiko-Verhältnis im Alter ungünstig ist",
      "D": "Der Wirkstoff ist wirksam, sollte aber in halbierter Dosis eingesetzt werden"
    },
    "answer": "C",
    "explanation": "FORTA bewertet Medikamente für ältere Patienten in Klassen von A (unverzichtbar) bis D (vermeiden). Klasse D bedeutet, dass Alternativen gesucht und die Verordnung kritisch geprüft werden.",
    "id": 567
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein 85-jähriger Patient wird mit akutem Delir aufgenommen. Er nimmt Oxybutynin, Amitriptylin und Diphenhydramin ein. Welche Überlegung steht im Vordergrund?",
    "options": {
      "A": "Die Wirkstoffe schützen das Gehirn vor Delir und sollten zur Stabilisierung auf eine Höchstdosis gesteigert werden",
      "B": "Die drei Medikamente sind Antidepressiva und können abrupt abgesetzt werden, ohne Absetzphänomene",
      "C": "Die anticholinerge Gesamtlast verursacht oder verstärkt das Delir",
      "D": "Anticholinergika beeinflussen die Kognition nicht, das Delir muss deshalb andere Ursachen haben"
    },
    "answer": "C",
    "explanation": "Anticholinergika wirken zentral und können im Alter Verwirrtheit auslösen. Die Addition mehrerer Substanzen erhöht die Last, sie zu reduzieren ist eine kausale Maßnahme. Abrupte Beendigung ist dennoch mit Bedacht vorzunehmen.",
    "id": 568
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein 72-jähriger Patient mit Apixaban 5 mg zweimal täglich (eGFR 70 ml/min) soll eine Hüftendoprothese erhalten, die als Eingriff mit hohem Blutungsrisiko gilt. Was ist das übliche Vorgehen?",
    "options": {
      "A": "Apixaban etwa 48 Stunden vor dem Eingriff pausieren",
      "B": "Apixaban auf Phenprocoumon umstellen und die INR vor der Operation in den Zielbereich bringen",
      "C": "Apixaban bis zum Vorabend weiter einnehmen und morgens vor dem Eingriff eine Einzeldosis zusätzlich geben",
      "D": "Apixaban sieben Tage vorher absetzen und mit therapeutisch dosiertem Heparin überbrücken"
    },
    "answer": "A",
    "explanation": "DOAK haben eine kurze Halbwertszeit und eine vorhersagbare Wirkung. Bei hohem Blutungsrisiko und normaler Nierenfunktion reicht eine Pause von etwa zwei Tagen, ein Bridging bringt hier keinen Vorteil.",
    "id": 569
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit mechanischer Mitralklappe unter Phenprocoumon soll sich einer Operation mit hohem Blutungsrisiko unterziehen. Was ist richtig?",
    "options": {
      "A": "Phenprocoumon weiter einnehmen und die INR auf Werte um 1,0 senken, um Blutungen zu verhindern",
      "B": "Phenprocoumon ohne Überbrückung absetzen, weil Thromboembolien bei mechanischem Klappenersatz unwahrscheinlich sind",
      "C": "Phenprocoumon rechtzeitig absetzen und die Antikoagulation perioperativ mit therapeutisch dosiertem Heparin überbrücken",
      "D": "Phenprocoumon durch Acetylsalicylsäure ersetzen, die als Thrombozytenhemmer ausreichend gegen Klappenthromben wirkt"
    },
    "answer": "C",
    "explanation": "Bei mechanischer Mitralklappe ist das Thromboembolierisiko hoch. Deshalb wird Phenprocoumon abgesetzt und mit Heparin überbrückt. Acetylsalicylsäure bietet keinen ausreichenden Schutz.",
    "id": 570
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient unter Phenprocoumon kommt mit einer schweren gastrointestinalen Blutung und einer INR von 8,0. Welche Therapie ist angemessen?",
    "options": {
      "A": "Idarucizumab intravenös, da es das spezifische Antidot für Cumarine ist",
      "B": "Vitamin K intravenös und Prothrombinkomplexkonzentrat (PPSB) zur Wiederherstellung der Gerinnung",
      "C": "Protamin intravenös, da es die Wirkung von Cumarinen direkt neutralisiert",
      "D": "Tranexamsäure als einzige Maßnahme, weil sie die Cumarinwirkung rasch umkehrt"
    },
    "answer": "B",
    "explanation": "Cumarine hemmen die Synthese der Vitamin-K-abhängigen Faktoren. Vitamin K stellt diese langsam wieder her, PPSB bringt sie sofort. Protamin wirkt auf Heparin, Idarucizumab auf Dabigatran.",
    "id": 571
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Bei einer Patientin unter unfraktioniertem Heparin fallen die Thrombozyten an Tag 8 von 280 auf 90 pro nl, zugleich entwickelt sie eine tiefe Beinvenenthrombose. Was ist zu tun?",
    "options": {
      "A": "Auf niedermolekulares Heparin wechseln, da es in dieser Situation das Risiko der Reaktion verhindert",
      "B": "Thrombozyten transfundieren und Heparin unverändert fortführen, um eine Blutung auszuschließen",
      "C": "Heparindosis erhöhen, weil die Thrombose eine unzureichende Antikoagulation anzeigt und der Abfall unbedeutend ist",
      "D": "Heparin sofort absetzen, HIT-Diagnostik veranlassen und auf Argatroban oder Danaparoid wechseln"
    },
    "answer": "D",
    "explanation": "Ein Abfall um mehr als die Hälfte zwischen Tag 5 und 14 mit Thrombose spricht für eine heparininduzierte Thrombozytopenie Typ II. Heparine einschließlich niedermolekularer werden gestoppt, ein Alternativpräparat wird gegeben.",
    "id": 572
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient nennt eine Penicillinallergie, die vor 30 Jahren mit einem leichten Exanthem im Kindesalter aufgetreten sein soll, und braucht eine Aminopenicillintherapie. Was ist die beste Vorgehensweise?",
    "options": {
      "A": "Die Anamnese präzisieren und bei niedrigem Risiko eine allergologische Abklärung oder kontrollierte Provokation erwägen",
      "B": "Das Penicillin ohne weitere Prüfung geben, da Allergien nach Jahrzehnten spontan verschwinden",
      "C": "Penicillin zusammen mit einem Antihistaminikum geben, das die allergische Reaktion verhindert",
      "D": "Ein Reserveantibiotikum für künftige Therapien wählen, weil ein Allergieeintrag nicht hinterfragt werden darf"
    },
    "answer": "A",
    "explanation": "Viele angegebene Penicillinallergien sind nicht bestätigt. Eine genaue Anamnese und gegebenenfalls Testung vermeiden unnötige Reserveantibiotika, die oft breiter wirken und mit Resistenzen verbunden sind.",
    "id": 573
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Warum wird Gentamicin bei normaler Nierenfunktion häufig als einmal tägliche Gabe dosiert?",
    "options": {
      "A": "Die Wirkung ist zeitabhängig und die Substanz muss möglichst lange über der Hemmkonzentration liegen",
      "B": "Die Halbwertszeit beträgt mehr als 48 Stunden, sodass die Substanz selten gegeben werden muss",
      "C": "Die Wirkung ist konzentrationsabhängig und es besteht ein postantibiotischer Effekt",
      "D": "Die Substanz wird in der Leber abgebaut und kumuliert bei häufiger Gabe im Gewebe"
    },
    "answer": "C",
    "explanation": "Aminoglykoside töten konzentrationsabhängig und wirken nach Abfall des Spiegels weiter. Eine hohe Einmaldosis nutzt das aus, und ein niedriger Talspiegel verringert das Risiko für Nieren- und Innenohrschäden.",
    "id": 574
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Welche Maßnahme gehört zum Antibiotic Stewardship nach Beginn einer kalkulierten Breitspektrumtherapie?",
    "options": {
      "A": "Nach 48 bis 72 Stunden anhand von Klinik und Mikrobiologie die Therapie überprüfen",
      "B": "Die Therapie bis zum vollständigen Verschwinden aller Laborauffälligkeiten unverändert fortführen",
      "C": "Das Antibiotikum nach fünf Tagen routinemäßig auf ein Reserveantibiotikum erweitern",
      "D": "Die Therapiedauer pauschal auf vierzehn Tage festlegen, damit Rückfälle ausbleiben"
    },
    "answer": "A",
    "explanation": "Stewardship bedeutet gezielten Antibiotikaeinsatz. Nach Vorliegen von Erreger und Verlauf wird die Therapie auf das schmalste wirksame Spektrum umgestellt oder beendet, das senkt Resistenzen und Nebenwirkungen.",
    "id": 575
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient unter Sertralin erhält wegen einer MRSA-Infektion Linezolid. Nach zwei Tagen bestehen Unruhe, Schwitzen, Fieber und Klonus der Beine. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Eine Hypoglykämie durch Linezolid mit Verwirrtheit und feuchter Haut ohne neuromuskuläre Zeichen",
      "B": "Ein malignes neuroleptisches Syndrom durch Linezolid mit Rigor und fehlendem Klonus",
      "C": "Ein Serotoninsyndrom durch die Kombination von SSRI und dem schwach MAO-hemmenden Linezolid",
      "D": "Eine Alkoholentzugssymptomatik, da die Symptome typischerweise zwei Tage nach Medikationsbeginn auftreten"
    },
    "answer": "C",
    "explanation": "Linezolid hemmt schwach die Monoaminoxidase. Zusammen mit einem SSRI kann ein Serotoninsyndrom mit Hyperthermie, Klonus und vegetativer Symptomatik entstehen. Ein malignes neuroleptisches Syndrom zeigt Rigor und keinen Klonus.",
    "id": 576
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient unter Digoxin entwickelt nach Beginn einer Diuretikatherapie Übelkeit, Sehstörungen mit Gelbsehen und Bradykardie. Welcher Faktor erhöht die Digitalistoxizität besonders?",
    "options": {
      "A": "Eine Hypokaliämie, denn Kaliummangel verstärkt die Bindung von Digoxin an die Na-K-ATPase",
      "B": "Eine Hyperkaliämie, denn zu viel Kalium verdrängt Digoxin vom Wirkort",
      "C": "Eine Hypernatriämie, denn Natrium konkurriert mit Digoxin um die Bindungsstelle",
      "D": "Eine Hypophosphatämie, denn niedrige Phosphatspiegel hemmen die Digoxinbindung an Plasmaproteine"
    },
    "answer": "A",
    "explanation": "Bei Hypokaliämie bindet Digoxin stärker an die Natrium-Kalium-ATPase, die Toxizität steigt auch bei normalem Spiegel. Schleifendiuretika führen leicht zu Kaliumverlust, deshalb sind Kontrollen nötig.",
    "id": 577
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient unter stabiler Lithiumtherapie mit Spiegel 0,7 mmol/l bekommt wegen Rückenschmerzen Ibuprofen. Was ist zu erwarten?",
    "options": {
      "A": "Die Lithiumwirkung wird verlängert, aber der gemessene Serumspiegel ändert sich nicht",
      "B": "Der Lithiumspiegel fällt, weil Ibuprofen die Lithiumausscheidung über die Niere steigert",
      "C": "Der Lithiumspiegel bleibt gleich, weil Lithium in der Leber metabolisiert wird",
      "D": "Der Lithiumspiegel kann ansteigen, da NSAR die renale Lithiumausscheidung vermindern"
    },
    "answer": "D",
    "explanation": "Lithium wird nur renal eliminiert. NSAR, ACE-Hemmer und Thiazide verringern die Clearance, der Spiegel steigt, und Tremor, Ataxie oder Erbrechen können auf eine Intoxikation hinweisen.",
    "id": 578
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein 76-jähriger Patient nimmt Ramipril und Hydrochlorothiazid und beginnt wegen Arthroseschmerzen Diclofenac. Wenige Tage später steigt das Kreatinin deutlich. Wie heißt dieses Muster?",
    "options": {
      "A": "Rebound-Phänomen: nach dem Absetzen eines der drei Medikamente steigt das Kreatinin an",
      "B": "Serotoninsyndrom: die drei Wirkstoffe verstärken die serotonerge Übertragung im Gehirn",
      "C": "Kalziumparadoxon: die Wirkstoffe senken gemeinsam das Serumkalzium und verursachen eine Nephrokalzinose",
      "D": "Triple Whammy: ACE-Hemmer, Diuretikum und NSAR in Kombination erhöhen das Risiko eines akuten Nierenversagens"
    },
    "answer": "D",
    "explanation": "NSAR verengen die afferente Arteriole, ACE-Hemmer weiten die efferente, das Diuretikum senkt das Volumen. Gemeinsam fällt der Filtrationsdruck, und es droht ein akutes Nierenversagen.",
    "id": 579
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit koronarer Herzkrankheit nimmt Acetylsalicylsäure 100 mg ein und verwendet bei Schmerzen regelmäßig Ibuprofen. Welches Risiko besteht?",
    "options": {
      "A": "Ibuprofen kann die thrombozytenhemmende Wirkung von Acetylsalicylsäure durch Blockade der Bindungsstelle abschwächen",
      "B": "Ibuprofen wird durch Acetylsalicylsäure schneller abgebaut und wirkt deshalb schwächer analgetisch",
      "C": "Ibuprofen hebt die gastrointestinale Toxizität von Acetylsalicylsäure auf und macht Magenschutz überflüssig",
      "D": "Ibuprofen verstärkt die Wirkung von Acetylsalicylsäure so stark, dass Dosisanpassung erforderlich wird"
    },
    "answer": "A",
    "explanation": "Ibuprofen blockiert die Zugangsstelle der Cyclooxygenase, an der Acetylsalicylsäure irreversibel bindet. Die kardioprotektive Wirkung kann dadurch nachlassen, zusätzlich steigt das Blutungsrisiko.",
    "id": 580
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient nimmt seit Jahren Pantoprazol ohne klare Indikation. Welche Langzeitrisiken sind belegt und begründen eine regelmäßige Indikationsprüfung?",
    "options": {
      "A": "Hyperkaliämie, Nierensteine, Thrombozytose und erhöhte Rate an Harnwegsinfektionen",
      "B": "Hypomagnesiämie, erhöhtes Frakturrisiko, Clostridioides-difficile-Infektionen und B12-Mangel",
      "C": "Hypoglykämie, Leberzirrhose, Gewichtszunahme und ein Anstieg des Cholesterins",
      "D": "Hypokalzämie durch Kalziumausscheidung im Urin, Hyperurikämie und Thyreotoxikose"
    },
    "answer": "B",
    "explanation": "Eine Langzeitgabe von Protonenpumpenhemmern ist mit Magnesium- und B12-Mangel, Frakturen und enteralen Infektionen verbunden. Die Indikation und Dosis werden daher regelmäßig geprüft.",
    "id": 581
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine opioidnaive Patientin mit akuten postoperativen Schmerzen erhält ein Fentanylpflaster 25 µg/h. Was ist daran problematisch?",
    "options": {
      "A": "Das Pflaster hat bei opioidnaiven Patienten eine zu geringe Dosis und wirkt deshalb in der Regel nicht",
      "B": "Das Pflaster ist für Patienten mit stabiler Opioidtherapie und chronischen Schmerzen gedacht",
      "C": "Das Pflaster ist ungeeignet, weil Fentanyl im Gegensatz zu Morphin kein Opioid ist",
      "D": "Das Pflaster wirkt nach wenigen Minuten und ist deshalb für akute Schmerzspitzen am besten geeignet"
    },
    "answer": "B",
    "explanation": "Transdermales Fentanyl hat eine lange Anflutungszeit und keine rasche Titrierbarkeit. Bei opioidnaiven Patienten drohen Atemdepression und Überdosierung, deshalb ist es nur nach stabiler Einstellung geeignet.",
    "id": 582
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Opioidintoxikation durch Morphin retard erhält Naloxon und wird wach. Nach einer Stunde sedierend und mit flacher Atmung. Was erklärt das?",
    "options": {
      "A": "Die Atemdepression stammt von einer Allergie auf Naloxon, die erst nach einer Stunde sichtbar wird",
      "B": "Naloxon ist ein Partialagonist und löst bei Wiederholung selbst eine Atemdepression aus",
      "C": "Naloxon wirkt kürzer als das retardierte Opioid, sodass die Atemdepression wiederkehren kann",
      "D": "Naloxon wird im Körper zu einem Opioid abgebaut, das nach einer Stunde seine Wirkung entfaltet"
    },
    "answer": "C",
    "explanation": "Die Wirkdauer von Naloxon beträgt etwa 30 bis 90 Minuten und ist kürzer als die vieler Opioide. Nach dem Abklingen kann die Intoxikation wiederkehren, daher sind Überwachung und gegebenenfalls Wiederholung oder Perfusor nötig.",
    "id": 583
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein 48 kg schwerer Patient mit chronischem Alkoholkonsum nimmt wegen Schmerzen Paracetamol. Was gilt?",
    "options": {
      "A": "Die Tageshöchstdosis bleibt bei 6 g, weil der Alkohol die Wirkung abschwächt",
      "B": "Die Tageshöchstdosis wird wegen Lebervorschädigung und niedrigen Gewichts reduziert",
      "C": "Bei Überdosierung wird Naloxon als Antidot gegeben, da es die toxischen Metabolite bindet",
      "D": "Paracetamol ist bei Leberschäden das Mittel der Wahl, weil es nicht in der Leber metabolisiert wird"
    },
    "answer": "B",
    "explanation": "Paracetamol wird hepatisch metabolisiert, der toxische Metabolit NAPQI wird mit Glutathion entgiftet, dessen Vorrat bei Alkohol, Mangelernährung und niedrigem Gewicht verringert ist. Acetylcystein füllt den Vorrat auf.",
    "id": 584
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine 82-jährige Patientin mit Niereninsuffizienz und Diabetes nimmt Glibenclamid. Sie erleidet wiederholt Hypoglykämien. Welche Bewertung trifft zu?",
    "options": {
      "A": "Glibenclamid hat aktive Metabolite, die bei Niereninsuffizienz kumulieren",
      "B": "Glibenclamid wird nicht renal ausgeschieden, deshalb ist die Niereninsuffizienz ohne Bedeutung",
      "C": "Glibenclamid ist im Alter gut verträglich, die Hypoglykämien müssen andere Ursachen haben",
      "D": "Glibenclamid wirkt bei Niereninsuffizienz schwächer, daher sollte die Dosis verdoppelt werden"
    },
    "answer": "A",
    "explanation": "Sulfonylharnstoffe mit langer Wirkdauer und aktiven Metaboliten, vor allem Glibenclamid, führen im Alter und bei Niereninsuffizienz zu schweren Hypoglykämien. Sie stehen auf der PRISCUS-Liste.",
    "id": 585
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Warum wird ein SGLT2-Hemmer vor einer größeren Operation mit Nüchternheit rechtzeitig pausiert?",
    "options": {
      "A": "Wegen des Risikos einer euglykämischen Ketoazidose bei Nahrungskarenz und perioperativem Stress",
      "B": "Wegen einer ausgeprägten Hypokaliämie, die durch den Wirkstoff ausgelöst wird",
      "C": "Wegen einer Wechselwirkung mit volatilen Anästhetika, die zu Herzrhythmusstörungen führt",
      "D": "Wegen des Risikos einer schweren Hyperglykämie unmittelbar nach der ersten Einnahme"
    },
    "answer": "A",
    "explanation": "SGLT2-Hemmer fördern die Ketonkörperbildung. Bei Fasten, Operation und Insulinmangel kann eine Ketoazidose mit normalen Glukosewerten auftreten, die leicht übersehen wird. Daher wird einige Tage vorher pausiert.",
    "id": 586
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient trinkt täglich Grapefruitsaft und nimmt Felodipin. Welche Aussage trifft zu?",
    "options": {
      "A": "Grapefruit hemmt intestinales CYP3A4, die Bioverfügbarkeit von Felodipin steigt und Hypotonie droht",
      "B": "Grapefruit induziert CYP3A4 im Darm, der Felodipinspiegel sinkt und der Blutdruck bleibt unzureichend gesenkt",
      "C": "Grapefruit hemmt die renale Ausscheidung, was bei Niereninsuffizienz klinisch relevant wird",
      "D": "Grapefruit hat keinen Einfluss auf Kalziumkanalblocker, weil diese über Esterasen im Blut abgebaut werden"
    },
    "answer": "A",
    "explanation": "Furanocumarine der Grapefruit hemmen CYP3A4 in der Darmwand. Dadurch gelangt mehr Felodipin in den Kreislauf, der blutdrucksenkende Effekt und Nebenwirkungen wie Ödeme oder Kopfschmerz nehmen zu.",
    "id": 587
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Rivaroxaban beginnt eigenständig die Einnahme von Johanniskraut wegen leichter depressiver Verstimmung. Welche Folge ist zu erwarten?",
    "options": {
      "A": "Johanniskraut verstärkt die gerinnungshemmende Wirkung direkt am Faktor Xa",
      "B": "Johanniskraut hemmt CYP3A4 und der Rivaroxabanspiegel steigt mit erhöhtem Blutungsrisiko",
      "C": "Johanniskraut induziert CYP3A4 und P-Glykoprotein, der Rivaroxabanspiegel sinkt",
      "D": "Johanniskraut hat keinen Einfluss, weil Rivaroxaban nicht metabolisiert wird"
    },
    "answer": "C",
    "explanation": "Johanniskraut ist ein starker Induktor von CYP3A4 und P-Glykoprotein. Das senkt Spiegel von DOAK, Ciclosporin oder oralen Kontrazeptiva, deshalb sollte die Kombination vermieden werden.",
    "id": 588
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine Patientin mit Mammakarzinom nimmt Tamoxifen und erhält wegen Depression Paroxetin. Was ist problematisch?",
    "options": {
      "A": "Paroxetin verlängert die Halbwertszeit von Tamoxifen, wodurch eine Dosisreduktion nötig wird",
      "B": "Paroxetin induziert CYP2D6 und erhöht die Bildung von Endoxifen, sodass die Toxizität von Tamoxifen steigt",
      "C": "Paroxetin hemmt CYP2D6 und verringert die Bildung des aktiven Metaboliten Endoxifen",
      "D": "Paroxetin und Tamoxifen konkurrieren um die Plasmaproteinbindung, sodass die Wirkung beider steigt"
    },
    "answer": "C",
    "explanation": "Tamoxifen ist ein Prodrug und wird über CYP2D6 zu Endoxifen aktiviert. Starke CYP2D6-Hemmer wie Paroxetin oder Fluoxetin sollten vermieden werden, Alternativen sind zum Beispiel Venlafaxin oder Citalopram.",
    "id": 589
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient nach Stentimplantation nimmt Clopidogrel und benötigt einen Magenschutz. Welcher Protonenpumpenhemmer wird wegen einer Interaktion eher gemieden?",
    "options": {
      "A": "Omeprazol oder Esomeprazol, weil sie CYP2C19 hemmen und die Aktivierung von Clopidogrel verringern können",
      "B": "Keiner, weil Clopidogrel nicht über Cytochrom-P450-Enzyme aktiviert wird",
      "C": "Die Protonenpumpenhemmer gleichermaßen, weil sie unabhängig vom Wirkstoff identisch interagieren",
      "D": "Pantoprazol, weil es CYP2C19 stärker hemmt als andere Protonenpumpenhemmer"
    },
    "answer": "A",
    "explanation": "Clopidogrel ist ein Prodrug, das über CYP2C19 aktiviert wird. Omeprazol und Esomeprazol hemmen dieses Enzym stärker, Pantoprazol beeinflusst es kaum und ist die bevorzugte Wahl.",
    "id": 590
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Gicht nimmt Allopurinol und erhält wegen einer Autoimmunerkrankung Azathioprin in Standarddosis. Was droht?",
    "options": {
      "A": "Allopurinol hemmt die Xanthinoxidase, den Abbau des Azathioprinmetaboliten",
      "B": "Allopurinol hemmt die renale Ausscheidung von Azathioprin und verursacht eine Hyperkaliämie",
      "C": "Allopurinol und Azathioprin verstärken sich gegenseitig nicht, die Kombination ist unproblematisch",
      "D": "Allopurinol beschleunigt den Abbau von Azathioprin, sodass die Immunsuppression wirkungslos bleibt"
    },
    "answer": "A",
    "explanation": "Der Abbau von 6-Mercaptopurin, dem aktiven Metaboliten von Azathioprin, läuft über die Xanthinoxidase. Wird sie gehemmt, steigen die Spiegel und Zytopenien drohen, die Azathioprindosis wird auf etwa ein Viertel gesenkt.",
    "id": 591
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Welche Angaben umfasst die 5-R-Regel zur Vermeidung von Medikationsfehlern bei der Gabe?",
    "options": {
      "A": "Richtige Diagnose, richtige Station, richtige Packung, richtige Schicht und richtige Dokumentation",
      "B": "Richtiger Arzt, richtiges Rezept, richtige Apotheke, richtiger Preis und richtige Kasse",
      "C": "Richtiger Patient, richtiges Arzneimittel, richtige Dosis, Applikationsweg und Zeitpunkt",
      "D": "Richtige Laborwerte, richtiger Verlauf, richtiger Befund, richtige Prognose und richtige Aufklärung"
    },
    "answer": "C",
    "explanation": "Die 5-R-Regel prüft vor jeder Gabe Patient, Arzneimittel, Dosis, Applikationsweg und Zeitpunkt. Sie wird oft mit einem Vier-Augen-Prinzip kombiniert, um Verwechslungen bei ähnlich klingenden Präparaten zu vermeiden.",
    "id": 592
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Rote-Hand-Brief wird zu einem Ihrer häufig verordneten Medikamente veröffentlicht. Was bedeutet das?",
    "options": {
      "A": "Das Medikament wird endgültig vom Markt genommen, und die Packungen müssen innerhalb eines Tages zurückgegeben werden",
      "B": "Das Medikament wurde neu zugelassen und ist auf Fachärzte als Verordner beschränkt",
      "C": "Die Kassen übernehmen die Kosten des Medikaments ab sofort nicht mehr",
      "D": "Der Hersteller informiert in Abstimmung mit der Behörde über ein neu erkanntes Risiko"
    },
    "answer": "D",
    "explanation": "Rote-Hand-Briefe sind Informationen der pharmazeutischen Unternehmer über wichtige Sicherheitsinformationen, abgestimmt mit der Bundesoberbehörde. Eine Marktrücknahme ist möglich, aber nicht der Regelfall.",
    "id": 593
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Auf der Packung eines Arzneimittels steht ein schwarzes umgekehrtes Dreieck. Was bedeutet das?",
    "options": {
      "A": "Das Arzneimittel ist verschreibungsfrei und kann ohne ärztliche Rücksprache angewendet werden",
      "B": "Das Arzneimittel ist ein Betäubungsmittel und mit Spezialrezept zu verordnen",
      "C": "Das Arzneimittel ist ein Generikum und wurde ohne eigene Zulassungsstudien freigegeben",
      "D": "Das Arzneimittel unterliegt einer zusätzlichen Überwachung, Nebenwirkungen sind gezielt zu melden"
    },
    "answer": "D",
    "explanation": "Das Symbol kennzeichnet Arzneimittel, die in der EU zusätzlich überwacht werden, zum Beispiel weil sie neu sind oder wenig Langzeitdaten vorliegen. Meldungen von Nebenwirkungen sind hier besonders erwünscht.",
    "id": 594
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit schwerer Herzinsuffizienz nimmt ein Diuretikum und wird durch Hyponatriämie (Na 121 mmol/l) auffällig. Zuletzt wurde Sertralin neu angesetzt. Welche Überlegung ist richtig?",
    "options": {
      "A": "SSRI führen zu einer Hypernatriämie, deshalb liegt ein Laborfehler nahe",
      "B": "Eine Hyponatriämie kommt bei Niereninsuffizienz vor und ist hier ausgeschlossen",
      "C": "Thiazide und SSRI können jeweils eine Hyponatriämie verursachen",
      "D": "Hyponatriämie ist eine bekannte Folge einer zu hohen Salzzufuhr und hat keinen Bezug zur Medikation"
    },
    "answer": "C",
    "explanation": "Thiazide und SSRI sind häufige Ursachen einer Hyponatriämie, bei SSRI über ein SIADH. Bei neu aufgetretener Hyponatriämie wird die Medikation systematisch auf diese Auslöser geprüft.",
    "id": 595
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient nimmt Metamizol und entwickelt nach zehn Tagen Fieber und starke Halsschmerzen. Welche Konsequenz ist richtig?",
    "options": {
      "A": "Die Dosis von Metamizol verdoppeln, damit Fieber und Schmerzen besser kontrolliert werden",
      "B": "Metamizol fortsetzen und die Halsschmerzen mit einem Lutschtablette behandeln",
      "C": "Auf Acetylsalicylsäure wechseln und den Patienten nach einer Woche zur Kontrolle einbestellen",
      "D": "Metamizol absetzen und sofort ein Differenzialblutbild bestimmen"
    },
    "answer": "D",
    "explanation": "Metamizol kann selten eine Agranulozytose auslösen, die sich mit Fieber und Angina zeigt. Dann wird das Mittel abgesetzt und das Blutbild kontrolliert. Patienten werden vorab auf diese Warnzeichen hingewiesen.",
    "id": 596
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Unter Amiodaron, das ein Patient seit zwei Jahren wegen Vorhofflimmerns einnimmt, sind welche Kontrollen notwendig?",
    "options": {
      "A": "Eine jährliche Bestimmung des Kaliums, weil keine anderen Organe betroffen sind",
      "B": "Eine augenärztliche Kontrolle als einzige notwendige Maßnahme, weil Amiodaron Hornhauttrübungen verursacht",
      "C": "Eine monatliche Kontrolle der Gerinnungsparameter, weil Amiodaron die INR stark senkt",
      "D": "Regelmäßige Kontrolle von TSH, Leberwerten, EKG mit QTc sowie Lungenfunktion oder Röntgen bei Beschwerden"
    },
    "answer": "D",
    "explanation": "Amiodaron ist jodhaltig und lipophil. Es kann Schilddrüsenfunktionsstörungen, Hepatopathie, Lungenfibrose, QT-Verlängerung und Hornhautablagerungen verursachen, daher sind mehrere Verlaufskontrollen nötig.",
    "id": 597
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Epilepsie wird wegen Schmerzen mit Tramadol behandelt und nimmt zusätzlich Sertralin. Welche Gefahr besteht?",
    "options": {
      "A": "Tramadol ist ein reiner Opioidrezeptor-Antagonist und hat mit SSRI keine Wechselwirkung",
      "B": "Tramadol wird durch Sertralin inaktiviert und wirkt deshalb nicht mehr analgetisch",
      "C": "Tramadol erhöht die Krampfschwelle und schützt vor Anfällen, die Kombination ist daher erwünscht",
      "D": "Tramadol senkt die Krampfschwelle und kann zusammen mit SSRI ein Serotoninsyndrom auslösen"
    },
    "answer": "D",
    "explanation": "Tramadol hemmt zusätzlich die Wiederaufnahme von Serotonin und Noradrenalin und senkt die Krampfschwelle. Bei Epilepsie oder Kombination mit serotonergen Wirkstoffen ist es ungünstig.",
    "id": 598
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Eine 80-jährige Patientin nimmt seit fünf Jahren täglich Lorazepam 1 mg und möchte das Medikament beenden. Welches Vorgehen ist angemessen?",
    "options": {
      "A": "Auf eine doppelt so hohe Dosis eines anderen Benzodiazepins wechseln und dieses dann abrupt beenden",
      "B": "Die Dosis schrittweise über Wochen bis Monate reduzieren",
      "C": "Das Medikament von heute auf morgen absetzen, weil das Ausschleichen die Abhängigkeit verlängert",
      "D": "Das Medikament beibehalten, weil ein Absetzen nach fünf Jahren nicht mehr möglich ist"
    },
    "answer": "B",
    "explanation": "Nach längerer Einnahme führt abruptes Absetzen zu Entzugssymptomen bis hin zu Krampfanfällen. Ein gestuftes Ausschleichen in kleinen Schritten, begleitet von Beratung, ist Standard.",
    "id": 599
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Heparinperfusor enthält 25 000 IE unfraktioniertes Heparin in 50 ml. Der Patient soll 1000 IE pro Stunde erhalten. Welche Laufrate ist einzustellen?",
    "options": {
      "A": "5 ml pro Stunde",
      "B": "2 ml pro Stunde",
      "C": "0,5 ml pro Stunde",
      "D": "20 ml pro Stunde"
    },
    "answer": "B",
    "explanation": "25 000 IE in 50 ml ergeben 500 IE pro ml. Für 1000 IE pro Stunde sind 1000 geteilt durch 500, also 2 ml pro Stunde, nötig.",
    "id": 600
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Tumorschmerz erhält Morphin retard 120 mg pro Tag. Welche Einzeldosis eines schnell freisetzenden Morphins ist für Durchbruchschmerzen üblich?",
    "options": {
      "A": "Etwa ein Zwanzigstel der Tagesdosis, also rund 6 mg",
      "B": "Etwa ein Sechstel bis ein Zehntel der Tagesdosis",
      "C": "Die gesamte Tagesdosis, also 120 mg, als Einmalgabe",
      "D": "Etwa die Hälfte der Tagesdosis, also rund 60 mg"
    },
    "answer": "B",
    "explanation": "Die Bedarfsmedikation bei Durchbruchschmerz beträgt üblicherweise ein Sechstel bis ein Zehntel der Tagesdosis. Höhere Einzeldosen bergen das Risiko von Atemdepression und Sedierung.",
    "id": 601
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient soll Gentamicin nach Protokoll mit 5 mg pro kg Körpergewicht erhalten und wiegt 72 kg. Welche Dosis ist zu verabreichen?",
    "options": {
      "A": "144 mg",
      "B": "360 mg",
      "C": "36 mg",
      "D": "720 mg"
    },
    "answer": "B",
    "explanation": "Rechnung: 5 mg pro kg mal 72 kg ergibt 360 mg. Die anderen Werte entstehen durch Rechenfehler, etwa durch Teilung durch 5 oder eine Verwechslung der Zehnerpotenz.",
    "id": 602
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Welche Aussage zur Perioperativen Antibiotikaprophylaxe ist korrekt?",
    "options": {
      "A": "Die Prophylaxe wird über mindestens sieben postoperative Tage fortgeführt, um Infektionen auszuschließen",
      "B": "Die Einmalgabe erfolgt etwa 30 bis 60 Minuten vor dem Hautschnitt, sodass bei Schnitt ausreichende Gewebespiegel bestehen",
      "C": "Die Gabe erfolgt am Vorabend der Operation, damit der Wirkspiegel ausreichend lange besteht",
      "D": "Die Gabe erfolgt erst nach dem Wundverschluss, damit die Wirkung nicht durch die Narkose beeinträchtigt wird"
    },
    "answer": "B",
    "explanation": "Die Prophylaxe soll zum Zeitpunkt des Schnitts wirksame Gewebespiegel liefern und wird meist als Einzeldosis kurz vor dem Eingriff gegeben. Eine längere Gabe senkt die Infektionsrate nicht, erhöht aber Resistenzen.",
    "id": 603
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Welche Regelung gilt nach dem Entlassmanagement für Medikamente, die das Krankenhaus bei der Entlassung verordnet?",
    "options": {
      "A": "Es darf der Bedarf für drei Monate verordnet werden, damit der Hausarzt entlastet wird",
      "B": "Es darf die kleinste Packungsgröße für einen Zeitraum von bis zu sieben Tagen verordnet werden",
      "C": "Es dürfen nur Medikamente verordnet werden, die der Patient schon vor der Aufnahme eingenommen hat",
      "D": "Es darf keine Verordnung erfolgen, weil Rezepte niedergelassenen Ärzten vorbehalten sind"
    },
    "answer": "B",
    "explanation": "Das Krankenhaus darf im Rahmen des Entlassmanagements die kleinste Packung und eine Versorgung von maximal sieben Tagen verordnen. Zudem wird ein Medikationsplan mitgegeben, die Weiterverordnung übernimmt der Hausarzt.",
    "id": 604
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Epilepsie erhält Carbamazepin. Wegen unzureichender Kontrazeption fragt seine Partnerin nach hormonalen Methoden. Welche Beratung ist richtig?",
    "options": {
      "A": "Carbamazepin induziert CYP3A4 und senkt die Wirkung hormonaler Kontrazeptiva",
      "B": "Carbamazepin ersetzt die Wirkung hormonaler Kontrazeptiva und macht zusätzliche Verhütung überflüssig",
      "C": "Carbamazepin hat keine Wechselwirkung mit hormonalen Kontrazeptiva, die Pille ist unbedenklich",
      "D": "Carbamazepin hemmt CYP3A4 und verstärkt hormonale Kontrazeptiva, sodass eine Dosisreduktion nötig ist"
    },
    "answer": "A",
    "explanation": "Enzyminduzierende Antiepileptika wie Carbamazepin beschleunigen den Abbau von Östrogenen und Gestagenen. Die kontrazeptive Sicherheit sinkt, deshalb werden nicht hormonale Methoden oder Hormonspirale bevorzugt.",
    "id": 605
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit schwerer Niereninsuffizienz wird wegen einer Infektion mit einem renal eliminierten Antibiotikum behandelt. Welcher Fehler ist besonders gefährlich?",
    "options": {
      "A": "Die Gabe in kurzen Abständen zu wiederholen, um eine möglichst hohe Wirkung zu erzielen",
      "B": "Die Dosis rechnerisch an die Leberfunktion anzupassen, obwohl keine Lebererkrankung besteht",
      "C": "Die Standarddosis ohne Anpassung an die Nierenfunktion zu verabreichen",
      "D": "Die Dosis an das Alter statt an das Körpergewicht anzupassen, wie es bei Kindern üblich ist"
    },
    "answer": "C",
    "explanation": "Renal eliminierte Wirkstoffe kumulieren bei stark verminderter Clearance. Dosis oder Intervall müssen an die Nierenfunktion angepasst werden, sonst drohen Toxizitäten wie Krampfanfälle oder Ototoxizität.",
    "id": 606
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Bei einer 90-jährigen Patientin soll die Medikation reduziert werden (Deprescribing). Welches Vorgehen ist am besten begründet?",
    "options": {
      "A": "Die gesamte Medikation an einem Tag absetzen, um Wechselwirkungen auszuschließen und den Effekt zu erkennen",
      "B": "Medikamente der obersten Preiskategorie absetzen, weil sie Kosten verursachen",
      "C": "Gemeinsam mit der Patientin Ziele klären und Medikamente einzeln schrittweise absetzen",
      "D": "Die vom Facharzt verordneten Präparate absetzen und die des Hausarztes beibehalten"
    },
    "answer": "C",
    "explanation": "Deprescribing ist ein strukturierter Prozess mit Zielklärung, Nutzen-Risiko-Abwägung und schrittweisem Absetzen. So lassen sich Absetzeffekte erkennen und der Patientenwunsch wird berücksichtigt.",
    "id": 607
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Welche Aussage über Wechselwirkungen mit Clarithromycin und Ticagrelor ist korrekt?",
    "options": {
      "A": "Clarithromycin senkt den Ticagrelorspiegel, sodass die Thrombozytenhemmung unzureichend wird",
      "B": "Clarithromycin hebt die Wirkung von Ticagrelor auf, indem es den P2Y12-Rezeptor blockiert",
      "C": "Clarithromycin und Ticagrelor beeinflussen sich nicht, weil Ticagrelor renal ausgeschieden wird",
      "D": "Clarithromycin hemmt CYP3A4 stark, der Ticagrelorspiegel steigt und das Blutungsrisiko nimmt zu"
    },
    "answer": "D",
    "explanation": "Ticagrelor wird über CYP3A4 abgebaut. Starke Inhibitoren wie Clarithromycin erhöhen den Spiegel deutlich, deshalb ist die Kombination laut Fachinformation kontraindiziert.",
    "id": 608
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Ein Patient mit Parkinson-Syndrom erhält wegen Übelkeit Metoclopramid. Weshalb ist das problematisch?",
    "options": {
      "A": "Metoclopramid blockiert zentrale Dopaminrezeptoren und kann die Parkinson-Symptome verschlechtern",
      "B": "Metoclopramid verstärkt die Wirkung von Levodopa und macht eine Dosissenkung nötig",
      "C": "Metoclopramid hemmt die Aufnahme von Levodopa im Darm stark und ist daher wirkungslos",
      "D": "Metoclopramid ist ein Serotoninagonist und löst Rigor bei Kindern aus"
    },
    "answer": "A",
    "explanation": "Als Dopaminantagonist mit zentraler Wirkung kann Metoclopramid extrapyramidale Symptome auslösen oder verschlechtern. Bei Morbus Parkinson wird ein Antiemetikum ohne zentrale Dopaminblockade gewählt.",
    "id": 609
  },
  {
    "domain": "pharmakologie_amts",
    "question": "Welche Laborkonstellation spricht bei einem Patienten unter ACE-Hemmer und Spironolacton am ehesten für eine Medikamentennebenwirkung?",
    "options": {
      "A": "Kalium 3,0 mmol/l bei sinkendem Kreatinin",
      "B": "Kalzium 3,2 mmol/l bei normalem Kreatinin",
      "C": "Natrium 150 mmol/l bei normalem Kalium",
      "D": "Kalium 6,4 mmol/l bei zugleich steigendem Kreatinin"
    },
    "answer": "D",
    "explanation": "ACE-Hemmer und Spironolacton vermindern die Kaliumausscheidung. Bei eingeschränkter Nierenfunktion droht eine Hyperkaliämie, die lebensbedrohliche Arrhythmien verursachen kann, daher sind regelmäßige Kontrollen nötig.",
    "id": 610
  },
  {
    "domain": "innere_medizin",
    "question": "Ein 64-jähriger Mann hat seit 40 Minuten Thoraxschmerz, im EKG zeigen sich ST-Hebungen in V2 bis V5. Die nächste Katheterstation ist mit Transport in 50 Minuten erreichbar. Welches Vorgehen entspricht den ESC-Leitlinien?",
    "options": {
      "A": "Primäre PCI anstreben, da der Kontakt-zu-Ballon-Zeitrahmen von 120 Minuten eingehalten werden kann",
      "B": "Zuerst Troponin-Verlauf abwarten und bei steigendem Wert innerhalb von 24 Stunden koronarangiographieren",
      "C": "Fibrinolyse bevorzugen, weil eine Verlegung in ein Katheterzentrum das Ergebnis verschlechtert",
      "D": "Konservativ mit Heparin und Betablocker behandeln und die Angiographie elektiv planen"
    },
    "answer": "A",
    "explanation": "Bei STEMI gilt die primäre PCI als Standard, wenn sie innerhalb von 120 Minuten nach der Diagnose möglich ist. Troponin-Verlauf abzuwarten verzögert die Reperfusion. Eine Fibrinolyse ist nur sinnvoll, wenn die PCI-Zeit nicht eingehalten werden kann.",
    "id": 611
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Therapie der Herzinsuffizienz mit reduzierter Ejektionsfraktion (LVEF 35 Prozent) trifft zu?",
    "options": {
      "A": "Die Basistherapie besteht aus Schleifendiuretikum und Digitalis, weitere prognoseverbessernde Substanzen folgen erst nach mehreren Monaten stabiler Symptomatik",
      "B": "Betablocker sind bei dieser Ejektionsfraktion kontraindiziert, SGLT2-Hemmer sind bei Diabetes zugelassen",
      "C": "Die Basistherapie umfasst ARNI oder ACE-Hemmer, Betablocker, Mineralkortikoidrezeptor-Antagonist und SGLT2-Hemmer",
      "D": "Es genügt ein ACE-Hemmer, weitere Substanzen werden erst nach einer Dekompensation ergänzt"
    },
    "answer": "C",
    "explanation": "Die vier prognoseverbessernden Substanzklassen gehören bei HFrEF zur Basistherapie und werden früh kombiniert. SGLT2-Hemmer wirken unabhängig vom Diabetes. Diuretika lindern Symptome, verbessern aber die Prognose nicht.",
    "id": 612
  },
  {
    "domain": "innere_medizin",
    "question": "Eine 78-jährige Frau mit Vorhofflimmern hat Hypertonie und Diabetes mellitus. Wie hoch ist ihr CHA2DS2-VASc-Score?",
    "options": {
      "A": "4 Punkte, da das weibliche Geschlecht bei Frauen nicht gezählt wird",
      "B": "3 Punkte, da das Alter über 75 Jahre einen Punkt ergibt",
      "C": "5 Punkte (Alter 2, Hypertonie 1, Diabetes 1, weibliches Geschlecht 1)",
      "D": "6 Punkte, da das Vorhofflimmern selbst einen Punkt erhält"
    },
    "answer": "C",
    "explanation": "Alter von 75 Jahren oder mehr zählt zwei Punkte, Hypertonie und Diabetes je einen, das weibliche Geschlecht einen weiteren. Das Vorhofflimmern selbst wird nicht gezählt.",
    "id": 613
  },
  {
    "domain": "innere_medizin",
    "question": "Ein 83-jähriger Patient (62 kg, Kreatinin 1,6 mg/dl) erhält wegen Vorhofflimmerns Apixaban. Welche Dosis ist angezeigt?",
    "options": {
      "A": "5 mg zweimal täglich, da das Körpergewicht über 60 kg liegt und eine Reduktion deshalb nicht vorgesehen ist",
      "B": "2,5 mg einmal täglich wegen der Nierenfunktion",
      "C": "5 mg zweimal täglich, da lediglich ein Kriterium erfüllt ist",
      "D": "2,5 mg zweimal täglich, da Alter und Kreatinin zwei der drei Reduktionskriterien erfüllen"
    },
    "answer": "D",
    "explanation": "Die Dosis wird reduziert, wenn mindestens zwei von drei Kriterien vorliegen: Alter ab 80 Jahren, Gewicht bis 60 kg, Kreatinin ab 1,5 mg/dl. Hier sind Alter und Kreatinin erfüllt. Eine Einmalgabe ist bei Apixaban nicht vorgesehen.",
    "id": 614
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit COPD hatte im vergangenen Jahr zwei mittelschwere Exazerbationen. Welcher GOLD-Gruppe wird er zugeordnet?",
    "options": {
      "A": "Gruppe B, weil die Zuordnung nach der Symptomlast erfolgt",
      "B": "Gruppe A, weil Exazerbationen ohne Krankenhausaufnahme nicht zählen",
      "C": "Gruppe E, weil mindestens zwei mittelschwere Exazerbationen vorliegen",
      "D": "Gruppe C, weil die Gruppen C und D weiterhin getrennt geführt werden"
    },
    "answer": "C",
    "explanation": "Seit der GOLD-Überarbeitung gibt es die Gruppen A, B und E. Gruppe E gilt bei mindestens zwei mittelschweren oder einer zur Hospitalisierung führenden Exazerbation. Die früheren Gruppen C und D wurden zusammengeführt.",
    "id": 615
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Initialtherapie ist bei einem Patienten der GOLD-Gruppe B mit ausgeprägter Dyspnoe und seltenen Exazerbationen vorgesehen?",
    "options": {
      "A": "Ein inhalatives Kortikosteroid als Monotherapie",
      "B": "Ein kurzwirksamer Beta-2-Agonist bei Bedarf als Dauerlösung mit zusätzlicher Gabe eines Mukolytikums",
      "C": "Theophyllin als Mittel der ersten Wahl",
      "D": "Eine Kombination aus langwirksamem Beta-2-Agonisten und langwirksamem Anticholinergikum"
    },
    "answer": "D",
    "explanation": "Bei Gruppe B ist die LABA/LAMA-Kombination die Initialtherapie. Inhalative Steroide als Monotherapie sind bei COPD nicht empfohlen. Theophyllin spielt wegen enger therapeutischer Breite nur eine nachrangige Rolle.",
    "id": 616
  },
  {
    "domain": "innere_medizin",
    "question": "Ein 58-jähriger Patient mit Typ-2-Diabetes, HbA1c 7,4 Prozent und bekannter Herzinsuffizienz erhält Metformin. Was empfehlen aktuelle Leitlinien zusätzlich?",
    "options": {
      "A": "Ein Sulfonylharnstoff, um den HbA1c deutlich unter 6,5 Prozent zu senken",
      "B": "Pioglitazon wegen der Wirkung auf die Insulinresistenz",
      "C": "Keine Ergänzung, da der HbA1c im Zielbereich liegt",
      "D": "Einen SGLT2-Hemmer wegen des Nutzens bei Herzinsuffizienz, unabhängig vom HbA1c-Wert"
    },
    "answer": "D",
    "explanation": "Bei Herzinsuffizienz, chronischer Nierenkrankheit oder manifester atherosklerotischer Erkrankung wird ein SGLT2-Hemmer oder GLP-1-Agonist unabhängig vom HbA1c empfohlen. Pioglitazon kann eine Herzinsuffizienz verschlechtern.",
    "id": 617
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Albuminurie-Kategorie entspricht einer Albumin-Kreatinin-Ratio von 150 mg/g?",
    "options": {
      "A": "A1, normale bis leicht erhöhte Ausscheidung",
      "B": "A2, mäßig erhöhte Albuminausscheidung",
      "C": "A3, stark erhöhte Ausscheidung",
      "D": "A4, nephrotisches Ausmaß"
    },
    "answer": "B",
    "explanation": "Nach KDIGO gilt A1 unter 30 mg/g, A2 von 30 bis 300 mg/g und A3 über 300 mg/g. Eine Kategorie A4 existiert nicht.",
    "id": 618
  },
  {
    "domain": "innere_medizin",
    "question": "Bei einer Patientin beträgt die eGFR 38 ml/min/1,73 m² bei normaler Albuminurie. Welches KDIGO-Stadium liegt vor?",
    "options": {
      "A": "G3a",
      "B": "G4",
      "C": "G2",
      "D": "G3b"
    },
    "answer": "D",
    "explanation": "G3a umfasst 45 bis 59, G3b 30 bis 44, G4 15 bis 29 ml/min/1,73 m². Bei 38 liegt daher G3b vor. Die Albuminurie-Kategorie wird getrennt angegeben.",
    "id": 619
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit Pneumonie ist verwirrt, atmet 32 pro Minute, hat einen Blutdruck von 125/75 mmHg und ist 58 Jahre alt. Wie viele CRB-65-Punkte liegen vor?",
    "options": {
      "A": "1 Punkt, da die Verwirrtheit als einziges Kriterium gewertet wird",
      "B": "3 Punkte, da auch der Blutdruck gewertet wird",
      "C": "0 Punkte, da das Alter unter 65 Jahren liegt",
      "D": "2 Punkte (Verwirrtheit und Atemfrequenz ab 30)"
    },
    "answer": "D",
    "explanation": "Gewertet werden Verwirrtheit, Atemfrequenz ab 30, Blutdruck systolisch unter 90 oder diastolisch bis 60 mmHg und Alter ab 65. Blutdruck und Alter erfüllen die Kriterien hier nicht.",
    "id": 620
  },
  {
    "domain": "innere_medizin",
    "question": "Bei einem Patienten mit Hyponatriämie von 108 mmol/l und Krampfanfall wird hypertone Kochsalzlösung gegeben. Wie viel darf der Natriumspiegel in 24 Stunden höchstens steigen?",
    "options": {
      "A": "Um etwa 8 bis 10 mmol/l, um eine osmotische Demyelinisierung zu vermeiden",
      "B": "Um etwa 20 mmol/l, da der Anfall eine schnelle Normalisierung verlangt",
      "C": "Um 2 mmol/l pro Stunde bis zum Normwert, solange der Patient krampft",
      "D": "Eine Obergrenze besteht bei chronischer Hyponatriämie unter 120 mmol/l"
    },
    "answer": "A",
    "explanation": "Zu rasche Korrektur gefährdet vor allem Patienten mit chronischer Hyponatriämie durch die zentrale pontine Myelinolyse. Bei schweren Symptomen genügt oft ein Anstieg von wenigen mmol/l, danach wird begrenzt weiter korrigiert.",
    "id": 621
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit Niereninsuffizienz hat Kalium 7,1 mmol/l mit verbreitetem QRS-Komplex. Welche Maßnahme erfolgt zuerst?",
    "options": {
      "A": "Kalziumglukonat intravenös zur Membranstabilisierung",
      "B": "Orale Gabe eines Kaliumbinders und Kontrolle in 6 Stunden",
      "C": "Insulin mit Glukose, ohne weitere Therapie der Herzwirkung",
      "D": "Digitalis zur Frequenzkontrolle"
    },
    "answer": "A",
    "explanation": "Bei EKG-Veränderungen schützt Kalzium zuerst das Myokard, ohne den Kaliumspiegel zu senken. Insulin mit Glukose, Salbutamol und eine Elimination folgen. Ein Kaliumbinder wirkt zu langsam.",
    "id": 622
  },
  {
    "domain": "innere_medizin",
    "question": "Eine 24-jährige Patientin mit diabetischer Ketoazidose hat ein Kalium von 2,9 mmol/l. Was gilt für die Insulintherapie?",
    "options": {
      "A": "Insulin sofort starten, da es das Kalium anhebt",
      "B": "Insulin zunächst subkutan in niedriger Dosis geben, um die Hypokaliämie nicht zu verstärken und das Kalium später zu ersetzen",
      "C": "Insulin zurückstellen, Kalium ersetzen, bis ein Wert von mindestens 3,3 mmol/l erreicht ist",
      "D": "Bicarbonat vor Insulin geben, damit das Kalium steigt"
    },
    "answer": "C",
    "explanation": "Insulin treibt Kalium in die Zellen und kann eine ausgeprägte Hypokaliämie lebensbedrohlich verschärfen. Deshalb wird zuerst ausgeglichen. Bicarbonat senkt das Serumkalium zusätzlich.",
    "id": 623
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Diagnose der spontanen bakteriellen Peritonitis bei Leberzirrhose trifft zu?",
    "options": {
      "A": "Sie liegt bei mindestens 250 neutrophilen Granulozyten pro µl im Aszites vor",
      "B": "Sie liegt erst bei mehr als 1000 Leukozyten pro µl im Blut vor",
      "C": "Sie erfordert einen positiven Kulturbefund im Aszites, bevor eine Antibiotikatherapie begonnen werden darf",
      "D": "Sie ist bei fehlenden Bauchschmerzen ausgeschlossen"
    },
    "answer": "A",
    "explanation": "Entscheidend ist die Zellzahl im Aszites mit 250 oder mehr Neutrophilen pro µl, die Kultur kann negativ bleiben. Die Symptome sind oft gering, daher wird bei Aszites mit Verschlechterung diagnostisch punktiert.",
    "id": 624
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit Leberzirrhose blutet aus Ösophagusvarizen. Welche Maßnahmenkombination entspricht den Empfehlungen?",
    "options": {
      "A": "Protonenpumpenhemmer intravenös und Endoskopie nach 48 Stunden",
      "B": "Transfusion bis Hämoglobin 12 g/dl und Verzicht auf Antibiotika, da die Blutung eine Infektion ausschließt",
      "C": "Betablocker intravenös und Verzicht auf eine Endoskopie",
      "D": "Vasoaktive Therapie, Antibiotikaprophylaxe und Endoskopie mit Ligatur innerhalb von 12 Stunden"
    },
    "answer": "D",
    "explanation": "Terlipressin oder Somatostatin senken den Pfortaderdruck, eine Antibiotikaprophylaxe verbessert das Überleben, und die Gummibandligatur sichert die Blutung. Eine restriktive Transfusionsstrategie ist besser als hohe Zielwerte.",
    "id": 625
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Hämoglobin-Schwelle gilt für die Erythrozytentransfusion bei einem hämodynamisch stabilen Patienten ohne koronare Herzkrankheit mit oberer gastrointestinaler Blutung?",
    "options": {
      "A": "Etwa 10 g/dl, damit die Sauerstoffversorgung gesichert bleibt",
      "B": "Etwa 7 g/dl als Auslöser einer restriktiven Strategie",
      "C": "Etwa 5 g/dl, erst bei Symptomen",
      "D": "Der Wert spielt keine Rolle, entscheidend ist der Puls"
    },
    "answer": "B",
    "explanation": "Eine restriktive Strategie mit einer Schwelle von etwa 7 g/dl senkte in Studien die Mortalität gegenüber einer liberalen Strategie. Bei kardiovaskulärer Vorerkrankung wird höher angesetzt.",
    "id": 626
  },
  {
    "domain": "innere_medizin",
    "question": "Eine Patientin hat Fieber, Tachykardie und Hypotonie. Nach 30 ml/kg Kristalloid bleibt der mittlere arterielle Druck unter 65 mmHg und das Laktat liegt bei 4 mmol/l. Welche Diagnose trifft zu?",
    "options": {
      "A": "Sepsis ohne Organdysfunktion, weil das Fieber im Vordergrund steht und keine Vasopressoren erforderlich sind",
      "B": "Septischer Schock, weil trotz Volumengabe Vasopressoren nötig sind und das Laktat erhöht ist",
      "C": "SIRS ohne Infektion, weil Laktat unspezifisch ist",
      "D": "Anaphylaktischer Schock, weil Hypotonie vorliegt"
    },
    "answer": "B",
    "explanation": "Nach Sepsis-3 liegt ein septischer Schock vor, wenn trotz adäquater Volumengabe Vasopressoren für einen MAP von mindestens 65 mmHg nötig sind und das Laktat über 2 mmol/l liegt.",
    "id": 627
  },
  {
    "domain": "innere_medizin",
    "question": "Wann sollte bei Verdacht auf septischen Schock spätestens eine kalkulierte Antibiotikatherapie beginnen?",
    "options": {
      "A": "Innerhalb einer Stunde nach Erkennung",
      "B": "Innerhalb von 6 Stunden nach Aufnahme",
      "C": "Nach Vorliegen des Erregers in der Blutkultur",
      "D": "Innerhalb von 24 Stunden, sobald die Bildgebung vorliegt"
    },
    "answer": "A",
    "explanation": "Beim Schock zählt jede Stunde, daher wird die Antibiotikagabe nach Abnahme von Blutkulturen innerhalb einer Stunde empfohlen. Auf Befunde zu warten verschlechtert die Prognose.",
    "id": 628
  },
  {
    "domain": "innere_medizin",
    "question": "Ein 45-jähriger Patient mit Pleuraschmerz, Dyspnoe und Tachykardie ist hämodynamisch stabil, der Wells-Score liegt bei 2 Punkten, das D-Dimer ist stark erhöht. Wie geht man vor?",
    "options": {
      "A": "Erneutes D-Dimer nach 24 Stunden abwarten",
      "B": "Sofortige systemische Lyse wegen des erhöhten D-Dimers",
      "C": "CT-Pulmonalisangiographie, da die Wahrscheinlichkeit nicht niedrig genug für einen Ausschluss ist",
      "D": "Entlassung mit ambulanter Kontrolle, da der Wells-Score unter 4 liegt und der Patient hämodynamisch stabil ist"
    },
    "answer": "C",
    "explanation": "Bei erhöhtem D-Dimer und nicht niedriger Vortestwahrscheinlichkeit ist die Bildgebung nötig. Eine Lyse ist der hämodynamischen Instabilität vorbehalten.",
    "id": 629
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Therapie ist bei einer Lungenembolie mit Schock vorgesehen?",
    "options": {
      "A": "Niedermolekulares Heparin subkutan und frühe Mobilisation, da der Patient im Schock für eine Lyse zu instabil ist",
      "B": "Alleinige Sauerstoffgabe und Beobachtung",
      "C": "Betablocker zur Entlastung des rechten Ventrikels",
      "D": "Systemische Thrombolyse, sofern keine absoluten Kontraindikationen bestehen"
    },
    "answer": "D",
    "explanation": "Bei hämodynamischer Instabilität steht die rekanalisierende Therapie im Vordergrund. Subkutanes Heparin genügt bei stabilen Patienten mit niedrigem Risiko.",
    "id": 630
  },
  {
    "domain": "innere_medizin",
    "question": "Bei einem Patienten mit Verdacht auf bakterielle Endokarditis wurde eben ein Fieberschub festgestellt. Was ist vor Beginn der Antibiotika wichtig?",
    "options": {
      "A": "Eine einzelne Blutkultur nach Fieberanstieg abnehmen",
      "B": "Mindestens drei Blutkulturpaare aus getrennten Punktionen abnehmen",
      "C": "Auf Kulturen verzichten, da die Therapie sofort beginnt",
      "D": "Abstriche von der Haut statt Blutkulturen entnehmen"
    },
    "answer": "B",
    "explanation": "Der Erregernachweis ist Hauptkriterium der Duke-Kriterien und entscheidet über die gezielte Therapie. Mehrere Entnahmen erhöhen die Ausbeute und helfen bei der Unterscheidung von Kontaminanten.",
    "id": 631
  },
  {
    "domain": "innere_medizin",
    "question": "Ein 70-Jähriger hat eine symptomatische schwere Aortenklappenstenose mit Synkopen. Welche Empfehlung gilt?",
    "options": {
      "A": "Abwarten bis zur Herzinsuffizienz und dann medikamentös behandeln",
      "B": "Betablocker in hoher Dosis zur Senkung der Frequenz",
      "C": "Zeitnahe Aortenklappenersatztherapie, chirurgisch oder per Katheter nach Heart-Team-Entscheidung",
      "D": "Vasodilatatoren zur Nachlastsenkung als Dauertherapie, um die Auswurfleistung bei fixierter Obstruktion zu verbessern"
    },
    "answer": "C",
    "explanation": "Symptomatische schwere Stenosen haben ohne Klappenersatz eine schlechte Prognose. Vasodilatatoren können bei fixierter Obstruktion einen gefährlichen Blutdruckabfall auslösen.",
    "id": 632
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Initialtherapie gilt bei akuter idiopathischer Perikarditis ohne Hochrisikomerkmale?",
    "options": {
      "A": "Prednisolon in hoher Dosis als Mittel der ersten Wahl",
      "B": "Antikoagulation mit Heparin",
      "C": "Ein Betablocker zur Frequenzsenkung",
      "D": "Ein nichtsteroidales Antirheumatikum mit Colchicin"
    },
    "answer": "D",
    "explanation": "NSAR plus Colchicin senken das Rezidivrisiko. Kortikosteroide erhöhen die Rückfallrate und sind nur Reserve bei Kontraindikationen.",
    "id": 633
  },
  {
    "domain": "innere_medizin",
    "question": "Eine 72-jährige Patientin hat Kopfschmerz, Kieferschmerz beim Kauen und eine BSG von 95 mm. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Biopsie abwarten, bevor Kortikosteroide gegeben werden",
      "B": "Paracetamol und ambulante Kontrolle in einer Woche, da der Verlauf meist gutartig ist und keine Eile besteht",
      "C": "Sofort Glukokortikoide beginnen und die Temporalarterienbiopsie zeitnah anschließen",
      "D": "Antibiotika über 14 Tage bei Verdacht auf Sinusitis"
    },
    "answer": "C",
    "explanation": "Bei Verdacht auf Riesenzellarteriitis droht Erblindung, daher darf die Therapie nicht auf die Histologie warten. Die Biopsie bleibt über mehrere Tage aussagekräftig.",
    "id": 634
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Maßnahme steht bei Verdacht auf Addison-Krise an erster Stelle?",
    "options": {
      "A": "Zuerst einen ACTH-Test durchführen und erst bei pathologischem Ergebnis mit der Substitution beginnen",
      "B": "Fludrocortison oral als alleinige Therapie",
      "C": "Hydrocortison intravenös und Volumengabe, ohne den Laborbefund abzuwarten",
      "D": "Glukosegabe ohne Steroid"
    },
    "answer": "C",
    "explanation": "Die Nebennierenkrise ist lebensbedrohlich. Die Diagnostik kann nach Abnahme der Blutproben parallel erfolgen. Fludrocortison allein ersetzt die hohe Glukokortikoiddosis nicht.",
    "id": 635
  },
  {
    "domain": "innere_medizin",
    "question": "Eine Patientin hat Ferritin von 60 µg/l, Transferrinsättigung von 12 Prozent und ein CRP von 40 mg/l. Welche Interpretation ist richtig?",
    "options": {
      "A": "Ein Eisenmangel ist bei Entzündung wahrscheinlich, da Ferritin als Akutphaseprotein erhöht sein kann",
      "B": "Ein Eisenmangel ist ausgeschlossen, da Ferritin über 30 liegt",
      "C": "Eine Hämochromatose liegt vor, da die Sättigung niedrig und das Ferritin im Rahmen der Entzündung deutlich erhöht ist",
      "D": "Eine Eisentherapie ist unnütz bei Infekt"
    },
    "answer": "A",
    "explanation": "Ferritin steigt bei Entzündung an und kann einen Mangel maskieren. Eine niedrige Transferrinsättigung spricht für funktionellen oder echten Eisenmangel. Die Hämochromatose zeigt eine hohe Sättigung.",
    "id": 636
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Blutdruckzielwerte empfehlen die ESC-Leitlinien 2024 für die Behandlung der Hypertonie bei Erwachsenen, wenn die Therapie gut vertragen wird?",
    "options": {
      "A": "Ein systolischer Praxiswert von 120 bis 129 mmHg",
      "B": "Ein systolischer Praxiswert unter 160 mmHg",
      "C": "Ein systolischer Praxiswert von 140 bis 150 mmHg bei allen Patienten",
      "D": "Ein diastolischer Wert unter 60 mmHg"
    },
    "answer": "A",
    "explanation": "Die ESC empfiehlt als Ziel 120 bis 129 mmHg systolisch, sofern vertragen. Bei älteren, gebrechlichen Menschen wird individuell abgewogen.",
    "id": 637
  },
  {
    "domain": "innere_medizin",
    "question": "Ein 55-Jähriger hat hochsensitives Troponin, das bei Aufnahme und nach einer Stunde im Referenzbereich liegt, bei beschwerdefreier Ruhe-EKG. Wie ist der Algorithmus zu deuten?",
    "options": {
      "A": "Ein Infarkt ist erst nach 12 Stunden auszuschließen",
      "B": "Ein Myokardinfarkt kann nach dem 0/1-Stunden-Algorithmus ausgeschlossen werden",
      "C": "Das Troponin ist bei Gesunden unbrauchbar",
      "D": "Eine Katheteruntersuchung ist trotz unauffälliger Werte erforderlich, um eine Koronarstenose auszuschließen"
    },
    "answer": "B",
    "explanation": "Der ESC-0/1-Stunden-Algorithmus erlaubt einen schnellen Ausschluss bei niedrigen Werten und fehlendem Anstieg, sofern die Symptome länger als drei Stunden bestehen und das EKG unauffällig ist.",
    "id": 638
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur akuten Pankreatitis ist richtig?",
    "options": {
      "A": "Eine mehrtägige strikte Nahrungskarenz ist Standard",
      "B": "Eine frühe orale Ernährung und bedarfsgerechte Flüssigkeitszufuhr verbessern den Verlauf",
      "C": "Prophylaktische Antibiotika werden bei nekrotisierender Pankreatitis routinemäßig gegeben, um Infektionen zu verhindern",
      "D": "Hochvolumige Infusion mit mehr als zehn Litern in den ersten Stunden ist erforderlich"
    },
    "answer": "B",
    "explanation": "Die frühe Ernährung erhält die Darmbarriere. Eine prophylaktische Antibiotikagabe ist nicht empfohlen, Flüssigkeit wird zielgerichtet und nicht überschießend gegeben.",
    "id": 639
  },
  {
    "domain": "innere_medizin",
    "question": "Bei einer Frau mit akuter Divertikulitis, Fieber und lokalem Druckschmerz ohne Abszess und ohne Risikofaktoren ist welches Vorgehen vertretbar?",
    "options": {
      "A": "Operation innerhalb von 24 Stunden",
      "B": "Stationäre Aufnahme mit intravenöser Dreifachtherapie über zehn Tage, auch bei unkompliziertem Verlauf",
      "C": "Koloskopie am selben Tag zur Klärung",
      "D": "Ambulante Behandlung mit Beobachtung, ein Antibiotikum nur bei Risikofaktoren oder Komplikationen"
    },
    "answer": "D",
    "explanation": "Die unkomplizierte Divertikulitis kann ohne Antibiotika behandelt werden, wenn keine Risikofaktoren bestehen. Eine Koloskopie im akuten Schub birgt ein Perforationsrisiko.",
    "id": 640
  },
  {
    "domain": "innere_medizin",
    "question": "Welches Intervall gilt für die Ultraschall-Überwachung auf ein hepatozelluläres Karzinom bei Leberzirrhose?",
    "options": {
      "A": "Einmal jährlich bei allen Patienten",
      "B": "Alle 6 Monate",
      "C": "Alle 3 Wochen",
      "D": "Bei erhöhtem Bilirubin"
    },
    "answer": "B",
    "explanation": "Bei Zirrhose wird ein Screening mit Sonographie, ggf. mit AFP, im Abstand von sechs Monaten empfohlen, weil die Verdopplungszeit kleiner Tumoren dafür passt.",
    "id": 641
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Eradikation von Helicobacter pylori ist richtig?",
    "options": {
      "A": "Sie ist bei Ulcus ventriculi indiziert, bei Ulcus duodeni ist sie nicht nötig, und der Erfolg wird bereits unter laufender PPI-Therapie überprüft",
      "B": "Sie ist bei Ulkuskrankheit indiziert und der Erfolg wird frühestens vier Wochen nach Therapieende kontrolliert",
      "C": "Der Erfolg wird unter laufender PPI-Therapie getestet",
      "D": "Eine Kontrolle ist nach erfolgreicher Therapie nicht sinnvoll"
    },
    "answer": "B",
    "explanation": "Protonenpumpenhemmer können falsch-negative Atemtests oder Stuhltests erzeugen und müssen pausiert werden. Die Kontrolle soll mindestens vier Wochen nach Ende der Antibiotika erfolgen.",
    "id": 642
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Befundkonstellation spricht für eine hypertensive Krise mit Endorganschaden?",
    "options": {
      "A": "Blutdruck 190/105 mmHg mit leichtem Schwindel ohne weitere Befunde",
      "B": "Blutdruck 175/100 mmHg bei Kopfschmerz nach Kaffeekonsum",
      "C": "Blutdruck 200/110 mmHg bei Messung beim Arztbesuch ohne Beschwerden",
      "D": "Blutdruck 220/125 mmHg mit Verwirrtheit und Papillenödem"
    },
    "answer": "D",
    "explanation": "Entscheidend ist der Endorganschaden, hier zerebral und am Augenhintergrund. Hohe Werte ohne Organschaden werden meist oral behandelt und nicht abrupt gesenkt.",
    "id": 643
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit Asthma bronchiale hat seit zwei Wochen nächtliche Beschwerden an drei Nächten pro Woche unter Bedarfsmedikation. Welche Anpassung ist nach Leitlinie sinnvoll?",
    "options": {
      "A": "Einführung eines inhalativen Kortikosteroids, bevorzugt in Kombination mit Formoterol bei Bedarf",
      "B": "Dauerhafte Steigerung der kurzwirksamen Betamimetika",
      "C": "Verzicht auf Steroide wegen möglicher Nebenwirkungen und Gabe von Antihistaminika zur Symptomkontrolle",
      "D": "Theophyllin als Initialtherapie"
    },
    "answer": "A",
    "explanation": "Eine Monotherapie mit kurzwirksamen Betamimetika wird nicht mehr empfohlen, weil sie die Entzündung nicht behandelt. ICS-Formoterol als Bedarfs- oder Erhaltungstherapie senkt Exazerbationen.",
    "id": 644
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Therapie eines akuten Gichtanfalls bei einem Patienten mit Niereninsuffizienz ist richtig?",
    "options": {
      "A": "Allopurinol wird sofort in hoher Dosis begonnen, um den Anfall durch rasche Harnsäuresenkung zu beenden",
      "B": "Kortikosteroide oder niedrig dosiertes Colchicin sind Alternativen, wenn NSAR kontraindiziert sind",
      "C": "NSAR sind wegen der Nierenfunktion Mittel der Wahl",
      "D": "Eine Therapie ist bei Niereninsuffizienz nicht möglich"
    },
    "answer": "B",
    "explanation": "Im akuten Anfall wird eine harnsäuresenkende Therapie nicht neu begonnen, sondern nach Abklingen. NSAR belasten die Niere und sind hier ungünstig.",
    "id": 645
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient nimmt Ramipril und erhält neu Spironolacton. Welche Kontrolle ist besonders wichtig?",
    "options": {
      "A": "Ein Blutbild mit Leukozyten nach vier Wochen",
      "B": "Der Thyreotropinwert",
      "C": "Eine Messung des Cholesterins",
      "D": "Kalium und Kreatinin innerhalb der ersten Woche"
    },
    "answer": "D",
    "explanation": "Die Kombination aus ACE-Hemmer und Mineralkortikoidrezeptor-Antagonist erhöht das Risiko einer Hyperkaliämie und eines Nierenversagens, daher engmaschige Kontrolle.",
    "id": 646
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Hypothyreose-Therapie mit Levothyroxin ist richtig?",
    "options": {
      "A": "Die Einnahme erfolgt zusammen mit dem Frühstückskaffee",
      "B": "Die Einnahme erfolgt nüchtern mit Abstand zu Kalzium- und Eisenpräparaten",
      "C": "Die Dosis wird nach dem fT3-Wert gesteuert",
      "D": "Die Einnahme erfolgt gemeinsam mit Eisen zur Resorptionsförderung"
    },
    "answer": "B",
    "explanation": "Nahrung, Kalzium und Eisen vermindern die Resorption. Die Steuerung erfolgt über das TSH.",
    "id": 647
  },
  {
    "domain": "innere_medizin",
    "question": "Welches Merkmal unterscheidet ein hepatorenales Syndrom von einer prärenalen Azotämie?",
    "options": {
      "A": "Es bessert sich nach Volumengabe zuverlässig und erfordert keine zusätzliche Therapie mit Albumin",
      "B": "Es beruht auf einem Verschluss der Nierenarterie",
      "C": "Es spricht nicht auf Volumengabe an und wird mit Albumin und Vasokonstriktoren behandelt",
      "D": "Es verlangt eine sofortige Dialyse"
    },
    "answer": "C",
    "explanation": "Beim hepatorenalen Syndrom führt die splanchnische Vasodilatation zu renaler Minderperfusion. Therapeutisch kommen Albumin und Terlipressin zum Einsatz.",
    "id": 648
  },
  {
    "domain": "innere_medizin",
    "question": "Welcher Laborbefund passt zu einer akuten Hepatitis-B-Infektion?",
    "options": {
      "A": "HBsAg negativ und Anti-HBs positiv nach Impfung",
      "B": "Anti-HBc-IgG positiv bei negativem HBsAg und positivem Anti-HBs",
      "C": "Anti-HBs positiv und Anti-HBc negativ",
      "D": "HBsAg positiv und Anti-HBc-IgM positiv"
    },
    "answer": "D",
    "explanation": "Akut: HBsAg und Anti-HBc-IgM. Isoliertes Anti-HBs spricht für Impfschutz, Anti-HBs plus Anti-HBc-IgG für eine ausgeheilte Infektion.",
    "id": 649
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Blutzuckereinstellung im höheren Lebensalter mit Multimorbidität ist richtig?",
    "options": {
      "A": "Der Zielwert liegt für alle Patienten unter 6,0 Prozent",
      "B": "Hypoglykämien sind bei älteren Menschen unproblematisch und werden gegenüber hohen Werten in Kauf genommen",
      "C": "Der HbA1c-Zielwert wird individuell oft höher angesetzt, um Hypoglykämien zu vermeiden",
      "D": "Insulin ist bei Typ-2-Diabetes im Alter verboten"
    },
    "answer": "C",
    "explanation": "Die NVL empfiehlt individuelle Ziele. Hypoglykämien erhöhen im Alter das Sturz- und Demenzrisiko.",
    "id": 650
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient entwickelt unter Vancomycin und Piperacillin-Tazobactam einen Kreatininanstieg. Was ist ein sinnvoller Schritt?",
    "options": {
      "A": "Die Dosis beider Mittel verdoppeln",
      "B": "Zusätzlich ein NSAR zur Fiebersenkung geben",
      "C": "Die Kombination überprüfen und nephrotoxische Medikamente reduzieren oder ersetzen",
      "D": "Die Antibiotika sofort absetzen und bis zur Normalisierung des Kreatinins keine Alternative geben"
    },
    "answer": "C",
    "explanation": "Die Kombination ist mit akutem Nierenversagen assoziiert. Spiegelkontrolle, Dosisanpassung und Umstellung gehören zum Management.",
    "id": 651
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Nadelstich-Verletzung durch einen HIV-positiven Patienten mit nicht nachweisbarer Viruslast trifft am ehesten zu?",
    "options": {
      "A": "Das Übertragungsrisiko ist extrem niedrig, die Beratung durch eine HIV-Fachstelle ist dennoch zeitnah einzuholen",
      "B": "Eine Postexpositionsprophylaxe wird automatisch begonnen, die Viruslast spielt für die Entscheidung keine Rolle",
      "C": "Eine Übertragung ist bei Nadelstich mit hoher Wahrscheinlichkeit zu erwarten",
      "D": "Eine Meldung an die Berufsgenossenschaft ist bei geringem Risiko nicht erforderlich, eine Dokumentation und Beratung ebenfalls nicht"
    },
    "answer": "A",
    "explanation": "Die Entscheidung über die PEP erfolgt individuell innerhalb von Stunden nach Beratung. Auch ein geringes Risiko wird dokumentiert und begleitet.",
    "id": 652
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zu Eisenmangelanämie bei einem 62-Jährigen ohne Blutverlustanamnese ist richtig?",
    "options": {
      "A": "Sie wird mit oraler Eisentherapie behandelt, eine Endoskopie ist bei fehlenden Beschwerden nicht erforderlich",
      "B": "Sie ist im Alter normal",
      "C": "Sie spricht für eine Hämochromatose",
      "D": "Sie erfordert die Suche nach einer gastrointestinalen Blutungsquelle, auch bei fehlenden Beschwerden"
    },
    "answer": "D",
    "explanation": "Ein Eisenmangel bei älteren Menschen hat meist einen Blutverlust als Ursache, etwa durch ein Kolonkarzinom. Gastroskopie und Koloskopie sind angezeigt.",
    "id": 653
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit akut dekompensierter Herzinsuffizienz hat Beinödeme, Lungenstauung und einen systolischen Blutdruck von 130 mmHg. Welche Erstmaßnahme ist angezeigt?",
    "options": {
      "A": "Hochdosiert Betablocker intravenös zur Frequenzsenkung",
      "B": "Ein Schleifendiuretikum intravenös, Sauerstoff nur bei Hypoxämie",
      "C": "Flüssigkeitsbolus zur Verbesserung der Vorlast",
      "D": "Kalziumkanalblocker vom Verapamil-Typ zur Entlastung"
    },
    "answer": "B",
    "explanation": "Bei Kongestion lindern Schleifendiuretika rasch die Symptome. Ein Volumenbolus würde die Lungenstauung verstärken, Verapamil ist bei reduzierter Pumpfunktion wegen der negativ inotropen Wirkung ungeeignet.",
    "id": 654
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Kombination aus Befunden spricht bei breitkomplexiger Tachykardie eher für eine ventrikuläre Tachykardie als für eine supraventrikuläre mit Schenkelblock?",
    "options": {
      "A": "Regelmäßige Frequenz von 150 pro Minute",
      "B": "Nachweis von AV-Dissoziation und Capture-Schlägen im EKG",
      "C": "Beginn nach körperlicher Belastung",
      "D": "Ein typischer Linksschenkelblock in früheren EKG"
    },
    "answer": "B",
    "explanation": "AV-Dissoziation, Capture- und Fusionsschläge sind spezifisch für eine ventrikuläre Tachykardie. Frequenz und Auslöser trennen die Formen nicht.",
    "id": 655
  },
  {
    "domain": "innere_medizin",
    "question": "Ein instabiler Patient mit Kammertachykardie und Puls hat Hypotonie und Bewusstseinstrübung. Welche Maßnahme ist vorrangig?",
    "options": {
      "A": "Synchronisierte Kardioversion unter Analgosedierung",
      "B": "Intravenöse Gabe von Adenosin als Bolus",
      "C": "Orale Gabe von Amiodaron und Beobachtung",
      "D": "Unsynchronisierter Schock mit hoher Energie"
    },
    "answer": "A",
    "explanation": "Bei Instabilität steht die elektrische Therapie im Vordergrund, synchronisiert wegen des vorhandenen Pulses. Adenosin wirkt bei Kammertachykardie nicht.",
    "id": 656
  },
  {
    "domain": "innere_medizin",
    "question": "Eine Patientin mit heparininduzierter Thrombozytopenie Typ II wird bei Thrombose behandelt. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Heparindosis wird halbiert und die Thrombozyten kontrolliert",
      "B": "Es werden Thrombozytenkonzentrate rasch gegeben, um die Blutungsgefahr bei niedriger Thrombozytenzahl zu senken",
      "C": "Die Therapie wird mit Phenprocoumon begonnen",
      "D": "Heparin wird abgesetzt und ein nichtheparinoides Antikoagulans wie Argatroban oder Fondaparinux gegeben"
    },
    "answer": "D",
    "explanation": "Bei HIT besteht ein paradoxes Thromboserisiko. Heparin muss sofort gestoppt werden. Cumarine allein sind in der Akutphase gefährlich, Thrombozytengabe kann Thrombosen verstärken.",
    "id": 657
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Pleurapunktat-Befundkombination spricht nach Light-Kriterien für ein Exsudat?",
    "options": {
      "A": "Verhältnis Pleuraprotein zu Serumprotein unter 0,3",
      "B": "Pleura-LDH unter einem Drittel der oberen Serumnorm",
      "C": "Verhältnis Pleuraprotein zu Serumprotein über 0,5",
      "D": "Klare Flüssigkeit mit niedriger Zellzahl"
    },
    "answer": "C",
    "explanation": "Ein Exsudat liegt vor, wenn mindestens ein Kriterium erfüllt ist: Proteinquotient über 0,5, LDH-Quotient über 0,6 oder Pleura-LDH über zwei Drittel der Serumnorm.",
    "id": 658
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Therapie ist bei einem schweren ersten Clostridioides-difficile-Infekt nach aktueller Leitlinie bevorzugt?",
    "options": {
      "A": "Metronidazol intravenös als Standard",
      "B": "Fidaxomicin oral, alternativ Vancomycin oral",
      "C": "Loperamid zur Stuhlregulierung",
      "D": "Weitere Gabe des auslösenden Antibiotikums bis zur Heilung"
    },
    "answer": "B",
    "explanation": "Die Therapie erfolgt oral mit Fidaxomicin oder Vancomycin. Loperamid kann ein toxisches Megakolon begünstigen, das auslösende Antibiotikum wird möglichst beendet.",
    "id": 659
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit Lymphom beginnt eine Chemotherapie. Welche Prophylaxe ist zur Vermeidung eines Tumorlysesyndroms sinnvoll?",
    "options": {
      "A": "Kaliumzufuhr zur Rhythmusstabilisierung am Herzen",
      "B": "Strikte Flüssigkeitsrestriktion",
      "C": "Reichlich Flüssigkeit und Allopurinol oder Rasburicase",
      "D": "Phosphatgabe zur Pufferung"
    },
    "answer": "C",
    "explanation": "Beim Zelluntergang werden Kalium, Phosphat und Harnsäure frei. Hydratation und Harnsäuresenkung schützen die Nieren.",
    "id": 660
  },
  {
    "domain": "innere_medizin",
    "question": "Eine Frau hat Kalzium von 3,4 mmol/l, ist exsikkiert und verwirrt. Welche Initialtherapie ist am sinnvollsten?",
    "options": {
      "A": "Kalziumgabe zur Stabilisierung",
      "B": "Rehydrierung mit isotoner Kochsalzlösung, danach ein Bisphosphonat",
      "C": "Thiazid zur Steigerung der Diurese",
      "D": "Vitamin D zur Förderung der Knochenmineralisation im Alter"
    },
    "answer": "B",
    "explanation": "Die schwere Hyperkalzämie wird zuerst mit Volumen behandelt. Bisphosphonate senken nach Stunden bis Tagen. Thiazide und Vitamin D steigern das Kalzium.",
    "id": 661
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Aussage zur Behandlung der rheumatoiden Arthritis ist richtig?",
    "options": {
      "A": "Methotrexat gilt als Anker-Substanz und wird mit Folsäure wöchentlich kombiniert",
      "B": "Methotrexat wird täglich eingenommen",
      "C": "Biologika werden vor Methotrexat eingesetzt, weil sie schneller wirken und besser verträglich sind",
      "D": "Glukokortikoide sind als Dauertherapie in hoher Dosis ideal"
    },
    "answer": "A",
    "explanation": "Methotrexat wird einmal wöchentlich dosiert, eine tägliche Einnahme verursacht schwere Toxizität. Folsäure senkt Nebenwirkungen. Biologika folgen bei unzureichender Wirkung.",
    "id": 662
  },
  {
    "domain": "innere_medizin",
    "question": "Bei einem Patienten mit nephrotischem Syndrom stehen Ödeme und Proteinurie im Vordergrund. Welche Proteinurie liegt typischerweise vor?",
    "options": {
      "A": "Unter 0,15 g pro Tag mit Mikrohämaturie",
      "B": "Etwa 1 g pro Tag ohne Hypoalbuminämie",
      "C": "Über 3,5 g pro Tag mit Hypoalbuminämie",
      "D": "Bis 30 mg pro Tag"
    },
    "answer": "C",
    "explanation": "Die Definition umfasst Proteinurie über 3,5 g pro Tag, Hypoalbuminämie, Ödeme und oft Hyperlipidämie. Eine Mikrohämaturie spricht eher für ein nephritisches Bild.",
    "id": 663
  },
  {
    "domain": "innere_medizin",
    "question": "Welche Indikation zur akuten Dialyse ist gegeben?",
    "options": {
      "A": "Therapierefraktäre Hyperkaliämie mit EKG-Veränderungen",
      "B": "Isolierter Kreatininanstieg auf 1,8 mg/dl im Verlauf",
      "C": "Leichte Ödeme bei stabiler Diurese",
      "D": "Harnstoff von 60 mg/dl ohne Symptome"
    },
    "answer": "A",
    "explanation": "Absolute Indikationen sind refraktäre Hyperkaliämie, Azidose, Überwässerung, urämische Komplikationen und dialysable Vergiftungen. Laborwerte allein genügen nicht.",
    "id": 664
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit Zöliakie wird glutenfrei ernährt. Welche Aussage trifft zu?",
    "options": {
      "A": "Die Diagnose erfordert die Antikörperbestimmung unter glutenhaltiger Kost, oft mit Dünndarmbiopsie",
      "B": "Die Diagnose wird besser unter glutenfreier Kost gestellt",
      "C": "Gliadin-Antikörper bei Gesunden beweisen die Erkrankung, sodass eine weitere Diagnostik überflüssig ist",
      "D": "Die Biopsie ist überflüssig"
    },
    "answer": "A",
    "explanation": "Eine Diät vor der Diagnostik verfälscht Serologie und Histologie. Bei Erwachsenen bleibt die Biopsie meist erforderlich.",
    "id": 665
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient mit Colitis ulcerosa hat blutige Durchfälle, Fieber und Tachykardie, Stuhlfrequenz 10 pro Tag. Welche Einstufung und Maßnahme sind richtig?",
    "options": {
      "A": "Leichter Schub, ambulante Mesalazin-Gabe",
      "B": "Remission, Therapie pausieren",
      "C": "Verdacht auf Reizdarm, die Stuhluntersuchung wird abgewartet",
      "D": "Schwerer Schub, stationäre Aufnahme und intravenöse Glukokortikoide"
    },
    "answer": "D",
    "explanation": "Mehr als sechs blutige Stühle mit systemischen Zeichen bedeuten einen schweren Schub nach Truelove und Witts. Ein toxisches Megakolon muss ausgeschlossen werden.",
    "id": 666
  },
  {
    "domain": "innere_medizin",
    "question": "Welcher Befund spricht bei Hyperthyreose für eine thyreotoxische Krise?",
    "options": {
      "A": "Isoliert erhöhtes TSH ohne Beschwerden",
      "B": "Hohes Fieber, Tachykardie und Bewusstseinsstörung bei Hyperthyreose",
      "C": "Mäßig erhöhte Herzfrequenz bei Hypothyreose ohne Fieber",
      "D": "Gewichtszunahme bei niedrigem fT4"
    },
    "answer": "B",
    "explanation": "Die thyreotoxische Krise ist lebensbedrohlich und erfordert intensivmedizinische Therapie mit Thyreostatika, Betablocker, Glukokortikoid.",
    "id": 667
  },
  {
    "domain": "innere_medizin",
    "question": "Ein Patient hat Blutdruckspitzen, Schweißausbrüche und Palpitationen. Welche Diagnostik ist bei Verdacht auf Phäochromozytom sinnvoll?",
    "options": {
      "A": "Metanephrine im Plasma oder 24-Stunden-Urin",
      "B": "Dexamethason-Hemmtest mit Kortisolmessung",
      "C": "Aldosteron-Renin-Quotient",
      "D": "Serum-Kortisol um Mitternacht"
    },
    "answer": "A",
    "explanation": "Metanephrine sind der empfohlene Screeningtest. Die anderen Tests betreffen Cushing-Syndrom, Hyperaldosteronismus und Kortisolrhythmus.",
    "id": 668
  },
  {
    "domain": "innere_medizin",
    "question": "Bei Verdacht auf thrombotisch-thrombozytopenische Purpura mit Fieber, Hämolyse und neurologischen Ausfällen ist welche Therapie dringend?",
    "options": {
      "A": "Plasmaaustausch, begleitet von Kortikosteroiden, ohne Thrombozytentransfusion als Routine",
      "B": "Thrombozytenkonzentrate zur Anhebung der Zahl, um Blutungen vorzubeugen, bis die Plasmatherapie wirkt",
      "C": "Heparin in therapeutischer Dosis",
      "D": "Beobachtung bis zum Ergebnis der ADAMTS13-Aktivität"
    },
    "answer": "A",
    "explanation": "Die Erkrankung ist ohne Plasmaaustausch hoch letal, die Therapie beginnt bei klinischem Verdacht. Thrombozytengabe kann die Mikrothrombose verstärken.",
    "id": 669
  },
  {
    "domain": "innere_medizin",
    "question": "Bei einer 66-jährigen Patientin mit Herzinsuffizienz und nichtvalvulärem Vorhofflimmern liegen weder eine mechanische Herzklappe noch eine mittelschwere bis schwere Mitralstenose vor. Welche Antikoagulation ist bevorzugt?",
    "options": {
      "A": "Ein Thrombozytenaggregationshemmer, etwa Acetylsalicylsäure, als Monotherapie",
      "B": "Ein niedermolekulares Heparin als Dauertherapie",
      "C": "Ein direktes orales Antikoagulans wie Apixaban",
      "D": "Phenprocoumon mit einem INR-Zielwert von 1,0 bis 1,5"
    },
    "answer": "C",
    "explanation": "Bei nichtvalvulärem Vorhofflimmern sind DOAK den Vitamin-K-Antagonisten mindestens gleichwertig und sicherer bei Hirnblutungen. Acetylsalicylsäure allein schützt unzureichend vor Schlaganfall.",
    "id": 670
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 24-jähriger Mann mit Schmerzen im rechten Unterbauch seit 20 Stunden, Leukozyten 13/nl und sonographisch inflammierter Appendix ohne Abszess fragt nach Alternativen zur Operation. Was entspricht der aktuellen Leitlinienlage?",
    "options": {
      "A": "Die Appendektomie bleibt Standard, eine primär antibiotische Therapie ist nach Aufklärung über das Rezidivrisiko eine Alternative",
      "B": "Die Appendektomie ist bei bestätigter Appendizitis innerhalb weniger Stunden zu erledigen",
      "C": "Die Therapie richtet sich nach dem Alvarado-Score, eine Bildgebung ist verzichtbar",
      "D": "Antibiotika sind vorgeschrieben, die Operation gilt bei unkomplizierter Form als kontraindiziert und wird vermieden"
    },
    "answer": "A",
    "explanation": "Bei unkomplizierter Appendizitis ist die konservative Behandlung eine Option, wenn der Patient über das Rezidivrisiko aufgeklärt ist. Die Operation bleibt Standard und ist nicht kontraindiziert, und ein Score ersetzt die Bildgebung nicht.",
    "id": 671
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine 61-jährige Patientin hat seit 36 Stunden rechtsseitige Oberbauchschmerzen, Fieber 38,4 Grad und im Ultraschall eine verdickte Gallenblasenwand mit Steinen. Welches Vorgehen ist in der Regel angezeigt?",
    "options": {
      "A": "Antibiotika und Cholezystektomie im Intervall nach etwa sechs Wochen Abwarten",
      "B": "Eine frühe laparoskopische Cholezystektomie in den ersten Tagen nach Beschwerdebeginn",
      "C": "ERCP mit Papillotomie als Standardtherapie der akuten Cholezystitis mit Steinen",
      "D": "Primäre perkutane Cholezystostomie als bevorzugtes Verfahren bei Patienten ab 60 Jahren"
    },
    "answer": "B",
    "explanation": "Bei akuter Cholezystitis wird die laparoskopische Cholezystektomie früh angestrebt. Die Drainage ist Patienten mit hohem Operationsrisiko vorbehalten, und eine ERCP behandelt Gangsteine, nicht die Entzündung der Gallenblase.",
    "id": 672
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 74-jähriger Mann hat Fieber mit Schüttelfrost, Ikterus und Oberbauchschmerz, RR 85/50 mmHg, Bilirubin 6,8 mg/dl. Welche Maßnahme ist neben Volumen und Antibiotika entscheidend?",
    "options": {
      "A": "Eine elektive Cholezystektomie nach Stabilisierung in zwei Wochen",
      "B": "Die zeitnahe Gallengangsdrainage per ERCP, bei Schock dringlich",
      "C": "Eine MRCP und danach die Planung der Drainage in der nächsten Woche",
      "D": "Eine Gallengangsdrainage erst nach Normalisierung des Blutdrucks"
    },
    "answer": "B",
    "explanation": "Eine Cholangitis mit Schock erfordert die rasche Entlastung des Gallengangs, meist per ERCP. Eine Verzögerung bis zur Stabilisierung erhöht die Sterblichkeit, weil die Drainage selbst die Ursache der Sepsis behandelt.",
    "id": 673
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine 58-jährige immunkompetente Patientin hat linksseitige Unterbauchschmerzen, ist afebril und isst und trinkt normal. Im CT zeigt sich eine Sigmadivertikulitis ohne Abszess und ohne freie Luft. Was ist zu empfehlen?",
    "options": {
      "A": "Stationäre Aufnahme und intravenöse Breitspektrum-Antibiose mit Meropenem über zehn Tage",
      "B": "Notfallmäßige Sigmaresektion noch in diesem Aufenthalt wegen des CT-Befunds",
      "C": "Ambulant symptomatisch behandeln, Antibiotika können bei Immunkompetenten entfallen",
      "D": "Sofortige Koloskopie zur Beurteilung der Divertikel und Biopsie der Wand"
    },
    "answer": "C",
    "explanation": "Die unkomplizierte Divertikulitis kann bei gutem Allgemeinzustand ambulant und, bei Immunkompetenten, ohne Antibiotikum behandelt werden. Die Koloskopie erfolgt erst nach Abklingen der Entzündung, um das Perforationsrisiko zu vermeiden.",
    "id": 674
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 66-jähriger Patient hat diffuse Peritonitis, Fieber und im CT eine perforierte Sigmadivertikulitis mit freier Flüssigkeit und Luft im gesamten Abdomen. Was ist die angemessene Therapie?",
    "options": {
      "A": "Konservative Therapie mit Antibiotika und Nahrungskarenz über fünf Tage mit Kontrolle",
      "B": "CT-gesteuerte Drainage des Abdomens als bevorzugtes Verfahren bei Peritonitis",
      "C": "Abwarten und Operation erst nach Normalisierung des CRP bei stabilem Kreislauf",
      "D": "Notfalloperation mit Herdsanierung durch Sigmaresektion, je nach Situation mit Stoma"
    },
    "answer": "D",
    "explanation": "Eine freie Perforation mit generalisierter Peritonitis erfordert die operative Herdsanierung. Eine Drainage ist bei umschriebenem Abszess sinnvoll, nicht bei diffuser Peritonitis.",
    "id": 675
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine 70-jährige Patientin mit früherer Laparotomie wegen Hysterektomie hat Erbrechen und Distension, im Röntgen dilatierte Dünndarmschlingen mit Spiegeln. Das Abdomen ist weich, Laktat und CRP sind normal. Was ist der erste Schritt?",
    "options": {
      "A": "Sofortige Laparotomie, weil ein Ileus mit Spiegelbildung eine Operationsindikation darstellt",
      "B": "Magensonde, Flüssigkeit und Elektrolyte, engmaschige klinische Kontrolle, bei Ischämiezeichen operieren",
      "C": "Orale Gabe von Laxantien und Entlassung nach Hause mit Kontrolle in einer Woche",
      "D": "Koloskopie zur Dekompression des Dünndarms mit anschließender Nahrungsaufnahme"
    },
    "answer": "B",
    "explanation": "Bei Verdacht auf Briden-Ileus ohne Peritonitis und Ischämiezeichen wird zunächst konservativ behandelt. Eine Operation ist bei Peritonismus, steigendem Laktat oder fehlender Besserung nötig.",
    "id": 676
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 78-jähriger Mann mit Vorhofflimmern ohne Antikoagulation hat plötzlich stärkste Bauchschmerzen bei weichem Abdomen und Laktat 5 mmol/l. Welche Maßnahme steht an erster Stelle?",
    "options": {
      "A": "Sofortige CT-Angiographie, Gefäßchirurgie, Heparin bei Embolieverdacht",
      "B": "Abwarten der Laktatkontrolle nach zwölf Stunden und Analgesie mit Opioiden",
      "C": "Sonographie des Abdomens und Entlassung bei unauffälligem Befund am Morgen",
      "D": "Diagnostische Koloskopie am selben Tag mit Biopsie der Schleimhaut"
    },
    "answer": "A",
    "explanation": "Der Verdacht auf akute Mesenterialischämie ist ein Zeitnotfall. Die CT-Angiographie sichert die Diagnose, und die Revaskularisation entscheidet über Darm und Überleben.",
    "id": 677
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 49-jähriger Patient hat plötzlich einsetzende, brettharte Bauchdecke, im Röntgen freie Luft unter dem Zwerchfell. Was folgt?",
    "options": {
      "A": "Konservative Therapie mit Protonenpumpenhemmer und Nahrungskarenz über mehrere Tage",
      "B": "Gastroskopie am nächsten Tag zur Biopsie, Operation je nach Befund danach",
      "C": "Antibiotikatherapie mit CT-Kontrolle nach 72 Stunden bei stabilem Kreislauf",
      "D": "Operative Versorgung des Ulkus, Protonenpumpenhemmer, Helicobacter-Test"
    },
    "answer": "D",
    "explanation": "Ein Magen- oder Duodenalulkus mit freier Perforation und Peritonitis wird operativ versorgt. Die Helicobacter-Eradikation folgt zur Rezidivprophylaxe.",
    "id": 678
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einer Patientin mit leichter biliärer Pankreatitis ist die Cholangitis ausgeschlossen. Was ist für den weiteren Verlauf in der Regel richtig?",
    "options": {
      "A": "Strikte Nahrungskarenz für eine Woche mit prophylaktischer Antibiotikagabe",
      "B": "Frühe orale Ernährung, balancierte Flüssigkeitsgabe und Cholezystektomie im selben Aufenthalt",
      "C": "Aggressive Volumengabe mit Kochsalzlösung über 72 Stunden und Cholezystektomie nach drei Monaten",
      "D": "Parenterale Ernährung ab dem ersten Tag und Cholezystektomie im Intervall"
    },
    "answer": "B",
    "explanation": "Bei leichter biliärer Pankreatitis wird früh gegessen, Flüssigkeit zurückhaltend gegeben und die Gallenblase im gleichen Aufenthalt entfernt, damit kein Rezidiv auftritt. Eine prophylaktische Antibiose ist nicht angezeigt.",
    "id": 679
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einer schweren akuten Pankreatitis fragt der Kollege nach der Rolle der ERCP. Wann ist sie indiziert?",
    "options": {
      "A": "Bei begleitender Cholangitis oder persistierender Gallengangsobstruktion, bei Cholangitis innerhalb von 24 Stunden",
      "B": "Bei biliärer Pankreatitis am Aufnahmetag unabhängig vom Befund",
      "C": "Bei einer Lipase über dem Dreifachen der Norm als Routinemaßnahme",
      "D": "Bei nekrotisierender Pankreatitis erst nach vier Wochen im Intervall zur Drainage des Pankreasgangs"
    },
    "answer": "A",
    "explanation": "Die ERCP ist nicht Routine, sondern der Cholangitis und der anhaltenden Obstruktion vorbehalten. Die Lipasehöhe entscheidet nicht über ihre Indikation.",
    "id": 680
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 72-jähriger Mann mit pulsierendem Bauchtumor hat Kreislaufinstabilität, im CT ein rupturiertes infrarenales Aortenaneurysma. Welches Volumenkonzept gilt bis zur Blutstillung?",
    "options": {
      "A": "Aggressive Volumengabe bis zur Normalisierung des Blutdrucks und anschließende Intervention",
      "B": "Stabilisierung auf der Intensivstation über 24 Stunden vor einer Intervention",
      "C": "Permissive Hypotension (systolisch 70 bis 90 mmHg) und sofortige Gefäßversorgung",
      "D": "Hochdosierte Vasopressoren statt Blutprodukten bei systolisch über 100 mmHg"
    },
    "answer": "C",
    "explanation": "Bei Aortenruptur soll der Druck nicht normalisiert werden, damit das Gerinnsel nicht abgesprengt wird. Die schnelle endovaskuläre oder offene Versorgung ist entscheidend.",
    "id": 681
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einem Polytrauma mit hämorrhagischem Schock soll Tranexamsäure eingesetzt werden. Was ist richtig?",
    "options": {
      "A": "Gabe erst nach der ersten Operation, wenn die Blutung kontrolliert ist",
      "B": "Gabe bis zu 24 Stunden nach dem Trauma mit unverändertem Nutzen",
      "C": "Gabe möglichst früh, spätestens innerhalb von drei Stunden",
      "D": "Gabe bei Patienten mit isoliertem Schädel-Hirn-Trauma ohne Blutung"
    },
    "answer": "C",
    "explanation": "Der Nutzen von Tranexamsäure ist zeitabhängig, nach drei Stunden fehlt er und kann sich ins Gegenteil kehren. Sie wird nicht auf Schädel-Hirn-Trauma beschränkt.",
    "id": 682
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 30-jähriger Motorradfahrer ist nach Sturz tachypnoisch, hat einseitig aufgehobenes Atemgeräusch, gestaute Halsvenen und fällt im Blutdruck. Was tun Sie als Erstes?",
    "options": {
      "A": "Röntgen des Thorax abwarten und danach über die Drainage entscheiden",
      "B": "Sofortige Entlastung des Pleuraraums ohne Röntgenaufnahme",
      "C": "Bluttransfusion und Intubation, die Entlastung folgt nach Stabilisierung",
      "D": "CT des Thorax im Schockraum, um die Entlastung genau zu planen"
    },
    "answer": "B",
    "explanation": "Ein Spannungspneumothorax ist eine klinische Diagnose und wird sofort entlastet. Jede Verzögerung durch Bildgebung gefährdet den Patienten.",
    "id": 683
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einem instabilen Patienten mit Verdacht auf Beckenringfraktur und Blutdruckabfall soll das Becken zunächst gesichert werden. Welche Maßnahme passt?",
    "options": {
      "A": "Wiederholte manuelle Kompression der Beckenschaufeln im Schockraum bis zur Operation und Blutstillung",
      "B": "Anlage eines Beckengurtes und Innenrotation der Beine zur Volumenreduktion, anschließend operative Stabilisierung",
      "C": "Lagerung in Kopftieflage ohne mechanische Fixierung",
      "D": "Aufschub bis zur CT im Anschluss an die Stabilisierung des Blutdrucks"
    },
    "answer": "B",
    "explanation": "Ein Beckengurt reduziert das Beckenvolumen und damit die Blutung. Wiederholte Manipulation kann Koagel lösen und die Blutung verstärken.",
    "id": 684
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "In der Massivtransfusion beim Trauma soll das Verhältnis der Blutprodukte festgelegt werden. Welche Aussage passt zur S3-Leitlinie?",
    "options": {
      "A": "Erythrozyten und Plasma etwa im Verhältnis 1 zu 1",
      "B": "Zuerst Erythrozyten, Plasma erst nach dem dritten Konzentrat",
      "C": "Plasma im Verhältnis 1 zu 4 zu den Erythrozyten",
      "D": "Thrombozyten vor allen anderen Produkten transfundieren"
    },
    "answer": "A",
    "explanation": "Die frühe Gabe von Plasma im Verhältnis nahe 1 zu 1 wirkt der traumainduzierten Koagulopathie entgegen. Das verzögerte Plasma verschlechtert die Gerinnung.",
    "id": 685
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Patient im hämorrhagischen Schock hat Körpertemperatur 33,8 Grad, pH 7,12 und eine Koagulopathie. Was spricht die Leitlinie als Vorgehen an?",
    "options": {
      "A": "Eine verkürzte Notoperation im Sinne einer Damage-Control-Strategie, die definitive Versorgung folgt nach Stabilisierung",
      "B": "Eine definitive Versorgung aller Verletzungen in einer einzigen langen Operation trotz Hypothermie",
      "C": "Ein Abbruch der Operation und Verlegung zur Rehabilitation",
      "D": "Eine Beschränkung auf Lagerungsmaßnahmen ohne Operation"
    },
    "answer": "A",
    "explanation": "Hypothermie, Azidose und Koagulopathie bilden die tödliche Trias. Damage Control begrenzt die Operation auf Blutstillung und Kontaminationskontrolle.",
    "id": 686
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine 55-jährige Patientin wird für eine Cholezystektomie vorbereitet. Wie lange vor Narkoseeinleitung dürfen laut gängiger Empfehlung feste Nahrung und klare Flüssigkeit zuletzt aufgenommen werden?",
    "options": {
      "A": "Feste Nahrung bis zwölf Stunden, klare Flüssigkeit bis sechs Stunden davor",
      "B": "Feste Nahrung bis sechs Stunden, klare Flüssigkeit bis zwei Stunden davor",
      "C": "Feste Nahrung bis vier Stunden, klare Flüssigkeit bis eine Stunde davor",
      "D": "Feste Nahrung und Flüssigkeit bis acht Stunden davor"
    },
    "answer": "B",
    "explanation": "Die Nüchternzeiten betragen sechs Stunden für feste Nahrung und zwei Stunden für klare Flüssigkeit. Längeres Fasten bringt keinen Sicherheitsgewinn.",
    "id": 687
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 68-jähriger Patient mit Vorhofflimmern nimmt Apixaban und Kreatinin-Clearance 70 ml/min. Eine größere Bauchoperation mit hohem Blutungsrisiko ist elektiv geplant. Was ist üblich?",
    "options": {
      "A": "Das DOAK wird etwa zwei Tage vorher pausiert, ohne Bridging",
      "B": "Das DOAK wird erst am Operationstag früh abgesetzt und danach überbrückt",
      "C": "Das DOAK wird eine Woche vor der Operation durch Heparin überbrückt",
      "D": "Das DOAK wird bis zur Operation weitergegeben und danach gestoppt"
    },
    "answer": "A",
    "explanation": "Bei hohem Blutungsrisiko und erhaltener Nierenfunktion wird das DOAK rund zwei Tage vorher pausiert. Wegen der kurzen Halbwertszeit ist ein Bridging nicht erforderlich.",
    "id": 688
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine Patientin mit mechanischer Mitralklappe und Vorhofflimmern nimmt Phenprocoumon und soll elektiv operiert werden. Was gilt?",
    "options": {
      "A": "Ein Bridging ist bei Patienten mit Phenprocoumon nicht vorgesehen, die Pause bleibt ungeschützt",
      "B": "Wegen des hohen Thromboembolierisikos ist ein Bridging mit Heparin in der Pause angezeigt",
      "C": "Phenprocoumon wird weitergegeben und die Operation erfolgt unter voller Antikoagulation",
      "D": "Die Antikoagulation wird bis nach der Operation ausgesetzt, ohne Ersatz und ohne Kontrolle"
    },
    "answer": "B",
    "explanation": "Ein Bridging ist Patienten mit hohem Thromboembolierisiko vorbehalten, etwa mit mechanischer Mitralklappe. Bei niedrigerem Risiko wird darauf verzichtet.",
    "id": 689
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 66-jähriger Patient mit Stent in der rechten Koronararterie vor vier Monaten (medikamentenbeschichtet, wegen stabiler KHK) soll für eine elektive Hernien-OP vorbereitet werden. Was ist richtig?",
    "options": {
      "A": "Beide Thrombozytenaggregationshemmer werden sofort abgesetzt und die Operation durchgeführt",
      "B": "ASS wird abgesetzt, Clopidogrel bleibt unverändert",
      "C": "Es wird eine Operation ohne Rücksprache mit dem Kardiologen geplant",
      "D": "Die elektive Operation wird verschoben, ASS wird weitergegeben"
    },
    "answer": "D",
    "explanation": "Nach Stentimplantation soll die duale Plättchenhemmung nicht frühzeitig beendet werden, deshalb wird elektiv verschoben. ASS bleibt als Basis erhalten.",
    "id": 690
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Welche Vorgehensweise bei perioperativer Antibiotikaprophylaxe entspricht der Leitlinie?",
    "options": {
      "A": "Gabe über fünf Tage postoperativ zur Vermeidung von Wundinfektionen und Anastomoseninsuffizienz",
      "B": "Gabe erst nach Wundverschluss im Aufwachraum",
      "C": "Einzeldosis etwa 30 bis 60 Minuten vor Hautschnitt, eine Fortsetzung über 24 Stunden ist in der Regel nicht nötig",
      "D": "Gabe bei Patienten mit Fieber vor der Operation"
    },
    "answer": "C",
    "explanation": "Die Prophylaxe wirkt, wenn bei Schnitt ausreichende Gewebespiegel bestehen. Eine längere Gabe erhöht Resistenzen und Nebenwirkungen ohne Nutzen.",
    "id": 691
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Welche Prophylaxe ist nach einer großen onkologischen Bauchoperation wegen eines Kolonkarzinoms üblich?",
    "options": {
      "A": "Acetylsalicylsäure in niedriger Dosis für drei Tage nach der Operation",
      "B": "Kompressionsstrümpfe bis zur Mobilisation als empfohlene Maßnahme",
      "C": "Niedermolekulares Heparin, bei Tumoren bis zu vier Wochen",
      "D": "Verzicht auf Prophylaxe, wenn der Patient früh mobilisiert wird"
    },
    "answer": "C",
    "explanation": "Das Thromboserisiko nach großer Tumoroperation ist hoch, deshalb gibt es eine verlängerte medikamentöse Prophylaxe. Strümpfe und Mobilisation allein reichen nicht.",
    "id": 692
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Im Rahmen der WHO-Checkliste für sichere Chirurgie werden drei Zeitpunkte unterschieden. Welche sind es?",
    "options": {
      "A": "Vor Narkoseeinleitung, vor Hautschnitt und vor Verlassen des Saals",
      "B": "Bei Aufnahme, bei der Visite und bei der Entlassung aus der Klinik",
      "C": "Vor der Aufklärung, vor der Narkose und nach der Operation",
      "D": "Vor Hautschnitt, nach Wundverschluss und bei Verlegung auf die Normalstation"
    },
    "answer": "A",
    "explanation": "Die Checkliste sichert Identität, Eingriff, Seite, Allergien und Zählkontrollen zu den drei genannten Zeitpunkten.",
    "id": 693
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Patient hat am sechsten Tag nach tiefer anteriorer Rektumresektion Fieber, Tachykardie und steigendes CRP, das Abdomen ist druckschmerzhaft. Was ist die wahrscheinlichste Ursache und das nächste Vorgehen?",
    "options": {
      "A": "Anastomoseninsuffizienz, daher CT mit Kontrastmittel und Revision",
      "B": "Normale postoperative Entzündungsreaktion, daher Abwarten mit Kontrolle",
      "C": "Pneumonie, daher Atemgymnastik und Antibiotika nach Antibiogramm",
      "D": "Wundinfekt der Bauchdecke, der ambulant mit Verbandswechsel behandelt wird"
    },
    "answer": "A",
    "explanation": "Die Insuffizienz tritt typischerweise zwischen dem dritten und siebten Tag auf. Die Bildgebung bestätigt sie und leitet die Revision oder Drainage.",
    "id": 694
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 79-jähriger Patient wird am zweiten postoperativen Tag nachts verwirrt, unruhig und zieht Zugänge. Was gehört zuerst zur Therapie?",
    "options": {
      "A": "Hochdosierte Benzodiazepine als Mittel der ersten Wahl bei Unruhe und Verwirrtheit",
      "B": "Fixierung des Patienten über die gesamte Nacht ohne weitere Maßnahmen",
      "C": "Entlassung am Morgen, damit die vertraute Umgebung die Verwirrtheit bessert",
      "D": "Auslöser beseitigen, nicht-medikamentöse Maßnahmen, Haloperidol bei Gefährdung"
    },
    "answer": "D",
    "explanation": "Delir hat körperliche Auslöser wie Schmerz, Infekt, Elektrolytstörung oder Medikamente. Benzodiazepine verstärken es meist.",
    "id": 695
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einem Patienten mit kolorektalem Karzinom im Stadium III nach R0-Resektion wird die weitere Therapie besprochen. Was ist üblich?",
    "options": {
      "A": "Verzicht auf weitere Behandlung bei regelmäßiger Nachsorge nach Leitlinie",
      "B": "Strahlentherapie des Kolons als Standard bei lymphknotenpositivem Tumor",
      "C": "Chemotherapie erst beim Auftreten eines Rezidivs im Verlauf",
      "D": "Adjuvante Chemotherapie mit einer Oxaliplatin-haltigen Kombination"
    },
    "answer": "D",
    "explanation": "Bei lymphknotenpositivem Kolonkarzinom nach kurativer Resektion senkt die adjuvante Chemotherapie das Rückfallrisiko. Eine Strahlentherapie gehört nicht zum Standard beim Kolonkarzinom.",
    "id": 696
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Rektumkarzinom im mittleren Drittel zeigt in MRT cT3, N positiv. Wie sieht das übliche Konzept aus?",
    "options": {
      "A": "Primäre Resektion ohne Vorbehandlung, danach Beobachtung ohne Chemotherapie",
      "B": "Chemotherapie als einzige Behandlung ohne Operation bei Lymphknotenbefall",
      "C": "Neoadjuvante Therapie, danach totale mesorektale Exzision",
      "D": "Lokale Exzision per transanaler Resektion mit anschließender Nachsorge"
    },
    "answer": "C",
    "explanation": "Bei fortgeschrittenem Rektumkarzinom senkt die neoadjuvante Therapie das Lokalrezidivrisiko, die totale mesorektale Exzision ist der operative Standard.",
    "id": 697
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 62-jähriger Mann hat eine einseitige Leistenhernie ohne Beschwerden und ohne Einklemmung. Was ist angemessen?",
    "options": {
      "A": "Sofortige Operation, weil das Inkarzerationsrisiko hoch ist und Beschwerden zu erwarten sind",
      "B": "Abwartendes Verhalten (Watchful Waiting) ist bei Männern mit asymptomatischer Hernie vertretbar",
      "C": "Bruchband ist zu verordnen",
      "D": "Ambulante Punktion der Bruchpforte"
    },
    "answer": "B",
    "explanation": "Studien zeigen bei Männern mit asymptomatischer Leistenhernie ein geringes Komplikationsrisiko, abwartendes Verhalten ist zulässig. Bei Frauen wird wegen der Schenkelhernie großzügiger operiert.",
    "id": 698
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine Patientin hat eine schmerzhafte, nicht reponible Leistenhernie, Erbrechen und Druckschmerz. Was ist zu tun?",
    "options": {
      "A": "Weiterer Reponierungsversuch in Sedierung am Folgetag nach Schmerzlinderung",
      "B": "Konservative Behandlung mit Wärme und Schmerzmitteln über 48 Stunden",
      "C": "Notfalloperation wegen Inkarzeration mit Beurteilung der Darmvitalität",
      "D": "Elektive Operation in vier Wochen nach Abklingen der Schwellung"
    },
    "answer": "C",
    "explanation": "Eine inkarzerierte Hernie mit Ileussymptomen ist ein Notfall, weil Darmnekrose droht.",
    "id": 699
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Nach totaler Thyreoidektomie klagt die Patientin am ersten Tag über Kribbeln um den Mund und in den Fingern. Was ist die wahrscheinliche Ursache und die Therapie?",
    "options": {
      "A": "Beidseitige Rekurrensparese mit Atemnot, Behandlung durch Tracheotomie",
      "B": "Thyreotoxische Krise mit Tachykardie, Behandlung mit Thyreostatika",
      "C": "Hypokalzämie bei Hypoparathyreoidismus, Therapie mit Kalzium",
      "D": "Hyperventilation durch Angst, Behandlung mit Rückatmung in eine Tüte"
    },
    "answer": "C",
    "explanation": "Kribbeln perioral und an den Fingern nach Thyreoidektomie weist auf eine Hypokalzämie hin. Eine Rekurrensparese äußert sich in Stimm- oder Atemproblemen.",
    "id": 700
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 45-jähriger Mann hat akute Lumbalgie mit Reithosenanästhesie, Harnverhalt und beidseitiger Fußheberschwäche. Was ist der nächste Schritt?",
    "options": {
      "A": "Physiotherapie und Wiedervorstellung nach sechs Wochen mit Analgetika",
      "B": "Notfall-MRT der LWS und zeitnahe Dekompression bei Cauda equina",
      "C": "CT in der nächsten Woche, bis dahin Schmerztherapie ambulant",
      "D": "Röntgenaufnahme der Lendenwirbelsäule und Entlassung mit Schmerzmitteln"
    },
    "answer": "B",
    "explanation": "Das Cauda-equina-Syndrom ist ein Notfall, bei dem die Dekompression binnen 24 bis 48 Stunden entscheidend für die Funktion von Blase und Mastdarm ist.",
    "id": 701
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine 84-jährige Patientin stürzt zu Hause, hat eine dislozierte Schenkelhalsfraktur und ist sonst orientiert und selbständig. Welche Empfehlung gilt?",
    "options": {
      "A": "Konservative Behandlung mit Bettruhe und Zugverband über vier Wochen bis zur knöchernen Konsolidierung",
      "B": "Operative Versorgung erst nach zehn Tagen zur Optimierung",
      "C": "Immobilisation im Gips mit späterer Mobilisation",
      "D": "Operative Versorgung möglichst innerhalb von 24 Stunden nach Aufnahme, bei Kopfersatz im Alter oft mit Prothese"
    },
    "answer": "D",
    "explanation": "Die frühe Operation innerhalb von 24 Stunden senkt die Sterblichkeit und die Komplikationen. Eine Verzögerung verschlechtert die Prognose.",
    "id": 702
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Patient hat nach Unterschenkelfraktur zunehmende, mit Analgetika kaum beherrschbare Schmerzen und Schmerzen bei passiver Dehnung der Zehen, der Kompartimentdruck ist erhöht. Was folgt?",
    "options": {
      "A": "Hochlagerung des Beins und weitere Analgesie über 24 Stunden",
      "B": "Anlage eines engeren Gipsverbandes zur Kompression der Schwellung",
      "C": "Dringliche Fasziotomie der betroffenen Kompartimente",
      "D": "Beobachtung bis zum Auftreten eines Pulsverlusts am Fuß"
    },
    "answer": "C",
    "explanation": "Beim Kompartmentsyndrom droht Muskelnekrose, deshalb wird früh gespalten. Ein Pulsverlust ist ein Spätzeichen.",
    "id": 703
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Patient kommt mit offener Unterschenkelfraktur Grad III nach Gustilo. Was ist die wichtigste Erstmaßnahme in der Klinik?",
    "options": {
      "A": "Verband und Antibiotika erst nach der definitiven Osteosynthese in den folgenden Tagen",
      "B": "Wundverschluss in der Notaufnahme und Gips",
      "C": "Beobachtung bis zum Auftreten von Infektionszeichen",
      "D": "Frühe Antibiotikagabe, in der ersten Stunde nach Trauma, steriler Verband und chirurgisches Débridement"
    },
    "answer": "D",
    "explanation": "Bei offenen Frakturen senkt die frühe Antibiotikagabe die Infektionsrate. Das Débridement erfolgt zeitnah, der Wundverschluss in der Notaufnahme ist nicht angezeigt.",
    "id": 704
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 54-jähriger Mann hat ein heißes, geschwollenes, schmerzhaftes Kniegelenk, Fieber und CRP 180. Die Punktion ergibt trübes Aspirat. Wie wird behandelt?",
    "options": {
      "A": "Ruhigstellung und Antibiotika für einen Tag, dann Verlaufskontrolle ambulant",
      "B": "Intraartikuläre Kortikosteroidinjektion zur Hemmung der Entzündung",
      "C": "Physiotherapie mit Kühlung und NSAR bis zur Besserung der Schwellung",
      "D": "Notfallmäßige arthroskopische Spülung, Antibiotika nach Kulturentnahme"
    },
    "answer": "D",
    "explanation": "Eine septische Arthritis zerstört den Knorpel binnen Tagen, daher ist die operative Sanierung dringlich. Kortikosteroide wären kontraindiziert.",
    "id": 705
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einem Patienten mit Hüft-TEP vor drei Wochen treten Fieber und eine eitrige Wunde auf. Wie sieht die Behandlung bei Frühinfektion üblicherweise aus?",
    "options": {
      "A": "Débridement mit Wechsel der mobilen Teile und gezielte Antibiotika",
      "B": "Antibiotika intravenös über drei Tage und anschließende Beobachtung",
      "C": "Sofortige Entfernung der gesamten Prothese mit Spacer in einem Schritt",
      "D": "Physiotherapie und Beobachtung bis zum Auftreten einer Sepsis"
    },
    "answer": "A",
    "explanation": "Frühinfektionen können mit Débridement und Wechsel der austauschbaren Teile bei Prothesenerhalt behandelt werden.",
    "id": 706
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine 47-jährige Patientin hat radikuläre Schmerzen mit L5-Symptomatik, keine Lähmungen, keine Blasenstörung. Welche Therapie ist zunächst richtig?",
    "options": {
      "A": "Sofortige Bandscheibenoperation, um bleibende Ausfälle sicher zu vermeiden",
      "B": "Bildgebung per MRT vor Therapiebeginn und mehrwöchige Bettruhe",
      "C": "Wirbelsäulenversteifung nach Ausschöpfung der konservativen Möglichkeiten",
      "D": "Zunächst konservative Therapie, Bildgebung bei Warnzeichen"
    },
    "answer": "D",
    "explanation": "Radikuläre Schmerzen ohne Warnzeichen bessern sich meist konservativ. Eine Operation ist bei Lähmungen, Cauda equina oder Therapieversagen angezeigt.",
    "id": 707
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einer 68-jährigen Patientin zeigt die DXA-Messung einen T-Wert von minus 2,8. Was gehört zur Behandlung?",
    "options": {
      "A": "Basismaßnahmen mit Kalzium und Vitamin D, Bewegung und je nach Risiko eine spezifische Therapie, etwa mit Bisphosphonat",
      "B": "Verzicht auf Therapie, da der Wert altersgemäß ist",
      "C": "Hormontherapie als Therapie der ersten Wahl bei Frauen nach der Menopause zur Senkung des Frakturrisikos",
      "D": "Prophylaktische Vertebroplastie der Brustwirbelsäule"
    },
    "answer": "A",
    "explanation": "Ein T-Wert unter minus 2,5 spricht für Osteoporose, die Behandlung richtet sich nach dem individuellen Frakturrisiko.",
    "id": 708
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Fußballer berichtet nach Verdrehtrauma über ein Knacken und instabiles Kniegelenk, Lachman-Test positiv. Was gilt?",
    "options": {
      "A": "Meniskusverletzung, die operativ behandelt werden muss, ohne weitere Diagnostik",
      "B": "Unproblematischer Befund ohne Bedarf für weitere Untersuchungen",
      "C": "Patellaluxation mit Reposition und Ruhigstellung für sechs Wochen",
      "D": "Verdacht auf vordere Kreuzbandruptur, MRT zur weiteren Klärung"
    },
    "answer": "D",
    "explanation": "Der positive Lachman-Test ist typisch für die vordere Kreuzbandruptur. Die Therapie richtet sich nach Stabilität und Anspruch.",
    "id": 709
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Eine 66-jährige Patientin hat fortgeschrittene Gonarthrose mit Ruheschmerz, trotz Gewichtsreduktion, Physiotherapie und Analgetika. Was ist das nächste Konzept?",
    "options": {
      "A": "Arthroskopische Spülung als Standardtherapie bei fortgeschrittener Arthrose",
      "B": "Intraartikuläre Kortikosteroide als Dauertherapie über mehrere Jahre",
      "C": "Prüfung eines Gelenkersatzes nach Ausschöpfung der konservativen Maßnahmen",
      "D": "Beobachtung ohne weitere Maßnahmen bis zum Eintritt von Ruheschmerz"
    },
    "answer": "C",
    "explanation": "Der Gelenkersatz ist angezeigt, wenn die konservative Therapie nicht reicht und der Leidensdruck hoch ist.",
    "id": 710
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 28-jähriger Mann hat nach einem Verkehrsunfall eine Rippenserienfraktur rechts mit Atemnot und Schmerzen. Was ist ein Kernpunkt der Behandlung?",
    "options": {
      "A": "Fester Thoraxverband zur Ruhigstellung der Rippenserie über mehrere Tage",
      "B": "Verzicht auf Analgetika, damit der Patient Schmerzen als Warnsignal spürt",
      "C": "Operative Stabilisierung der Rippen am Unfalltag als Regelversorgung",
      "D": "Effektive Schmerztherapie zur Atemunterstützung, ggf. Regionalanästhesie"
    },
    "answer": "D",
    "explanation": "Schmerz verhindert tiefes Atmen und fördert Pneumonie, deshalb steht die Analgesie im Vordergrund.",
    "id": 711
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Bei einem Patienten mit Thoraxtrauma entleeren sich nach Anlage der Drainage initial 1600 ml Blut. Was folgt?",
    "options": {
      "A": "Abwarten und Drainage entfernen, sobald der Patient stabil ist",
      "B": "Volumengabe und Kontrolle nach 24 Stunden ohne Intervention",
      "C": "Dringliche Thorakotomie bei Initialverlust über 1500 ml",
      "D": "Zweite Drainage zur besseren Entleerung des Hämatothorax"
    },
    "answer": "C",
    "explanation": "Ein Initialverlust über 1500 ml oder anhaltende Blutung über 200 ml pro Stunde ist ein Kriterium für die Thorakotomie.",
    "id": 712
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Patient mit stumpfem Bauchtrauma ist kreislaufinstabil, die FAST-Sonographie zeigt freie Flüssigkeit. Welche Konsequenz hat dies?",
    "options": {
      "A": "CT mit Kontrastmittel vor weiteren Maßnahmen",
      "B": "Notfalllaparotomie ohne weitere Bildgebung",
      "C": "Beobachtung auf der Intensivstation",
      "D": "Bauchpunktion zur Bestätigung der Blutung"
    },
    "answer": "B",
    "explanation": "Bei Instabilität und positivem FAST ist die Blutungsquelle abdominal zu suchen, die CT ist nur bei stabilem Patienten sinnvoll.",
    "id": 713
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein 52-jähriger Patient hat Schulterschmerz und kann den Arm nach Sturz nicht aktiv abspreizen, die passive Beweglichkeit ist frei. Woran ist zu denken?",
    "options": {
      "A": "An eine Ruptur der Rotatorenmanschette, die mit Sonographie oder MRT geklärt wird",
      "B": "An ein Karpaltunnelsyndrom",
      "C": "An eine Frozen Shoulder, weil die passive Beweglichkeit erhalten ist",
      "D": "An eine Klavikulafraktur ohne weiteren Abklärungsbedarf"
    },
    "answer": "A",
    "explanation": "Fehlende aktive bei erhaltener passiver Beweglichkeit weist auf Sehnenruptur hin, die Frozen Shoulder zeigt dagegen auch passiv Einschränkung.",
    "id": 714
  },
  {
    "domain": "chirurgie_orthopaedie",
    "question": "Ein Patient wird mit akuter Beinischämie vorgestellt: kaltes, blasses Bein, Pulse fehlen, Sensibilität eingeschränkt. Was ist der Ablauf?",
    "options": {
      "A": "Sofortige Heparinisierung und dringliche Revaskularisation, Embolektomie oder Intervention",
      "B": "Hochlagerung des Beins und Beobachtung über Nacht mit Kontrolle der Pulse",
      "C": "Warme Umschläge und orale Antikoagulation mit Bridging nach Entlassung",
      "D": "Angiographie am Folgetag und konservative Therapie bis dahin"
    },
    "answer": "A",
    "explanation": "Die akute Ischämie ist ein Zeitnotfall, bei dem Heparin sofort und die Revaskularisation binnen Stunden erfolgt.",
    "id": 715
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 45-jähriger Mann kommt mit seit drei Tagen bestehenden Kreuzschmerzen nach dem Heben, ohne Ausstrahlung, Fieber oder neurologische Ausfälle. Was ist am sinnvollsten?",
    "options": {
      "A": "Eine Überweisung zur Operation, damit eine chronische Verlaufsform sicher vermieden wird",
      "B": "Eine Bettruhe von mindestens zwei Wochen mit Schonung der Wirbelsäule und Krankschreibung",
      "C": "Ein MRT der Lendenwirbelsäule innerhalb der ersten Woche, um Bandscheibenvorfälle auszuschließen",
      "D": "Aufklärung über den günstigen Verlauf, Bewegung und kurzfristige Analgesie, keine Bildgebung"
    },
    "answer": "D",
    "explanation": "Unspezifischer akuter Kreuzschmerz ohne Warnzeichen verläuft meist günstig. Die Nationale Versorgungsleitlinie empfiehlt Aktivität, kurzzeitige Schmerzmittel und Beruhigung ohne Bildgebung. Bettruhe verzögert die Erholung, und frühe Bildgebung bringt keinen Nutzen.",
    "id": 716
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 62-jährige Patientin klagt über Rückenschmerzen, neu aufgetretene Harninkontinenz und Taubheit im Genitalbereich. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Ein Rezept für Ibuprofen und eine Wiedervorstellung in zwei Wochen zur Verlaufskontrolle",
      "B": "Eine Überweisung zur ambulanten Physiotherapie im Rahmen der nächsten freien Termine",
      "C": "Notfallmäßige Einweisung zur MRT wegen Verdacht auf ein Kauda-Syndrom",
      "D": "Ein Laborprofil mit Blutbild und CRP, danach ein Telefonat mit den Ergebnissen"
    },
    "answer": "C",
    "explanation": "Sattelanästhesie und neue Blasenstörung sind Warnzeichen für ein Kauda-equina-Syndrom. Es ist ein abwendbar gefährlicher Verlauf, der eine sofortige Bildgebung und Dekompression erfordert. Eine abwartende oder konservative Strategie wäre hier ein Fehler.",
    "id": 717
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Welche Erkrankungen gelten bei Brustschmerz in der Hausarztpraxis als abwendbar gefährliche Verläufe, die aktiv ausgeschlossen werden müssen?",
    "options": {
      "A": "Interkostalneuralgie, Refluxkrankheit, Rippenprellung und Herpes zoster",
      "B": "ACS, Lungenembolie, Aortendissektion und Spannungspneumothorax",
      "C": "Pleuritis, Perikarditis, Tietze-Syndrom und Soorösophagitis",
      "D": "Gastritis, Angststörung, Muskelverspannung und Hyperventilation"
    },
    "answer": "B",
    "explanation": "Abwendbar gefährliche Verläufe sind bedrohlich, aber bei frühem Erkennen behandelbar. Beim Brustschmerz sind das vor allem ACS, Lungenembolie, Aortendissektion und Spannungspneumothorax. Die anderen Diagnosen sind häufiger, aber meist harmlos.",
    "id": 718
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein Mann beschreibt den schlimmsten Kopfschmerz seines Lebens, der innerhalb von Sekunden aufgetreten ist. Woran ist zu denken?",
    "options": {
      "A": "An eine Subarachnoidalblutung, die Bildgebung und Einweisung als Notfall verlangt",
      "B": "An eine Sinusitis, die mit abschwellenden Nasentropfen und Antibiotika therapiert wird",
      "C": "An eine Migräne ohne Aura, die ambulant mit einem Triptan behandelt wird",
      "D": "An einen Spannungskopfschmerz, der mit Analgetika und Entspannung behandelt wird"
    },
    "answer": "A",
    "explanation": "Ein plötzlich einsetzender Vernichtungskopfschmerz ist ein Warnzeichen für eine Subarachnoidalblutung. Sie ist ein Notfall und erfordert sofort eine CT und stationäre Abklärung. Spannungskopfschmerz und Migräne entwickeln sich langsamer.",
    "id": 719
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 22-jährige Studentin hat Halsschmerzen, Fieber 38,6 °C, Tonsillenexsudat und tastbare Halslymphknoten, aber keinen Husten. Welcher Score hilft bei der Entscheidung zur Antibiotikatherapie?",
    "options": {
      "A": "Der Wells-Score zur Abschätzung der Wahrscheinlichkeit einer Beinvenenthrombose",
      "B": "Der Centor- beziehungsweise McIsaac-Score zur Abschätzung einer Streptokokken-Angina",
      "C": "Der CHA2DS2-VASc-Score zur Abschätzung des Schlaganfallrisikos",
      "D": "Der CURB-65-Score zur Beurteilung der Schwere einer Pneumonie"
    },
    "answer": "B",
    "explanation": "Der Centor-Score (Fieber, Exsudat, Lymphknoten, fehlender Husten) schätzt die Wahrscheinlichkeit einer Streptokokken-Angina. Er unterstützt die Entscheidung, ob ein Antibiotikum sinnvoll ist. Die anderen Scores gehören zu anderen Fragestellungen.",
    "id": 720
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 30-jähriger Patient hat seit fünf Tagen Husten mit Auswurf, kein Fieber, keine Atemnot, unauffälligen Lungenbefund. Was ist leitliniengerecht?",
    "options": {
      "A": "Amoxicillin über sieben Tage, um eine bakterielle Superinfektion zu verhindern",
      "B": "Ein Fluorchinolon als Reserveantibiotikum, damit die Heilung beschleunigt wird",
      "C": "Ein Röntgenbild des Thorax zur Sicherung der Diagnose, bevor eine Therapie begonnen wird",
      "D": "Symptomatische Therapie und Aufklärung über den Verlauf, ohne Antibiotikum"
    },
    "answer": "D",
    "explanation": "Die akute Bronchitis ist meist viral, Antibiotika verkürzen den Verlauf kaum und bringen Nebenwirkungen. Leitlinien empfehlen Aufklärung und symptomatische Behandlung. Ein Röntgenbild ist ohne Pneumoniezeichen nicht erforderlich.",
    "id": 721
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 28-jährige Frau hat typische Beschwerden eines unkomplizierten Harnwegsinfekts. Welche Behandlung ist leitliniengerecht?",
    "options": {
      "A": "Cefuroxim intravenös unter stationären Bedingungen für fünf Tage",
      "B": "Amoxicillin-Clavulansäure über vierzehn Tage zur Vermeidung von Rezidiven",
      "C": "Fosfomycin, Nitrofurantoin oder Pivmecillinam, bei leichten Beschwerden auch symptomatisches Vorgehen",
      "D": "Ciprofloxacin als Mittel der ersten Wahl über sieben Tage, weil es gut gewebegängig ist"
    },
    "answer": "C",
    "explanation": "Bei der unkomplizierten Zystitis der Frau sind Fosfomycin, Nitrofurantoin oder Pivmecillinam Mittel der ersten Wahl, bei leichten Beschwerden ist ein symptomatisches Vorgehen möglich. Fluorchinolone sollen wegen ihres Nebenwirkungsprofils zurückhaltend eingesetzt werden.",
    "id": 722
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Welche Aussage zur Blutdruckmessung zur Diagnose der Hypertonie nach den ESC-Leitlinien 2024 trifft zu?",
    "options": {
      "A": "Praxiswerte ab 140/90 mmHg gelten als Hypertonie, Selbst- oder 24-Stunden-Messung bestätigen sie",
      "B": "Werte unter 160/100 mmHg gelten bei Gesunden als unbedenklich und werden nicht behandelt",
      "C": "Eine einzelne Praxismessung von 135/85 mmHg genügt zur Diagnose und zum Therapiebeginn",
      "D": "Die 24-Stunden-Messung ist aus der Diagnostik entfernt worden und gilt als überholt"
    },
    "answer": "A",
    "explanation": "Hypertonie wird bei Praxiswerten ab 140/90 mmHg angenommen, bestätigt durch Mehrfachmessungen und ambulante Methoden (24-Stunden- oder Selbstmessung). Die ABDM bleibt wichtig, vor allem zum Ausschluss einer Weißkittelhypertonie.",
    "id": 723
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 58-jähriger Patient hat wiederholt Blutdruckwerte um 165/100 mmHg, keine Vorerkrankungen. Welche medikamentöse Einleitung ist sinnvoll?",
    "options": {
      "A": "Ein Betablocker als Monotherapie, damit die Herzfrequenz zuverlässig gesenkt wird",
      "B": "Ein ACE-Hemmer zusammen mit einem Sartan als Standardkombination zur doppelten Blockade des Systems",
      "C": "Ein Schleifendiuretikum in niedriger Dosis zur schnellen Senkung des Blutdrucks",
      "D": "ACE-Hemmer oder Sartan mit Calciumantagonist oder Thiazid, möglichst als Einzeltablette"
    },
    "answer": "D",
    "explanation": "Bei Blutdruckwerten deutlich über dem Zielbereich empfehlen die Leitlinien eine initiale Zweierkombination, vorzugsweise ACE-Hemmer oder Sartan mit Calciumantagonist oder Thiaziddiuretikum, als Einzeltablette. Betablocker sind nicht Mittel der ersten Wahl, und zwei ACE-Hemmer sind eine Doppelung.",
    "id": 724
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Bei einem 55-jährigen Patienten mit neu diagnostiziertem Typ-2-Diabetes und ohne Herz- oder Nierenerkrankung beginnt die medikamentöse Therapie leitliniengerecht mit welchem Wirkstoff?",
    "options": {
      "A": "Insulin glargin, weil die Insulinsekretion bei Diagnose meist erschöpft ist",
      "B": "Ein GLP-1-Rezeptoragonist als Erstlinie bei allen Patienten mit der Diagnose Diabetes",
      "C": "Metformin, begleitet von Ernährungsberatung, Bewegung und Schulung",
      "D": "Ein Sulfonylharnstoff, weil er den HbA1c-Wert am stärksten senkt"
    },
    "answer": "C",
    "explanation": "Metformin bleibt bei fehlender Kontraindikation das Mittel der ersten Wahl bei Typ-2-Diabetes. SGLT2-Hemmer oder GLP-1-Agonisten kommen bei Herzinsuffizienz, Niereninsuffizienz oder hohem kardiovaskulären Risiko früher in Betracht. Nichtmedikamentöse Maßnahmen begleiten jede Therapie.",
    "id": 725
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Bei einem multimorbiden 82-jährigen Patienten mit Diabetes und Demenz wird der HbA1c-Zielwert festgelegt. Welche Überlegung ist richtig?",
    "options": {
      "A": "Der Zielwert wird individuell höher angesetzt, um Hypoglykämien zu vermeiden",
      "B": "Es gilt ein Zielwert von 6,0 Prozent, weil alle Patienten mit Diabetes gleich eingestellt werden",
      "C": "Der Zielwert richtet sich nach dem Alter des Hausarztes und der Praxisroutine",
      "D": "Der HbA1c-Wert spielt im höheren Alter keine Rolle und wird nicht bestimmt"
    },
    "answer": "A",
    "explanation": "Bei älteren, multimorbiden Patienten sind die Ziele individuell zu setzen. Strenge Werte erhöhen das Risiko für Hypoglykämien und Stürze ohne gesicherten Nutzen. Die Gesamtsituation und die Wünsche des Patienten bestimmen das Ziel.",
    "id": 726
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 41-jähriger Mann fragt nach der Gesundheitsuntersuchung („Check-up“). Welche Regel gilt in der gesetzlichen Krankenversicherung?",
    "options": {
      "A": "Ab 40 Jahren besteht Anspruch jährlich, jüngere Versicherte haben keinen Anspruch",
      "B": "Ab 35 Jahren besteht Anspruch alle drei Jahre, zwischen 18 und 34 Jahren einmalig",
      "C": "Ab 35 Jahren besteht Anspruch alle zwei Jahre, zwischen 18 und 34 Jahren alle fünf Jahre",
      "D": "Ab 50 Jahren besteht Anspruch einmalig, davor wird die Untersuchung privat angeboten"
    },
    "answer": "B",
    "explanation": "Die Gesundheitsuntersuchung steht Versicherten ab 35 Jahren alle drei Jahre zu, im Alter von 18 bis 34 Jahren einmalig. Die genannten anderen Intervalle entsprechen nicht dem Leistungskatalog.",
    "id": 727
  },
  {
    "domain": "allgemeinmedizin",
    "question": "In welchem Abstand steht gesetzlich Versicherten ab 35 Jahren das Hautkrebsscreening zu?",
    "options": {
      "A": "Einmal im Jahr",
      "B": "Alle fünf Jahre",
      "C": "Alle zwei Jahre",
      "D": "Alle drei Jahre"
    },
    "answer": "C",
    "explanation": "Das Hautkrebsscreening ist ab dem Alter von 35 Jahren alle zwei Jahre Kassenleistung. Es kann mit der Gesundheitsuntersuchung kombiniert werden. Häufigere Untersuchungen sind ohne besondere Indikation keine Regelleistung.",
    "id": 728
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Wem wird in Deutschland ein einmaliges Ultraschallscreening auf ein Bauchaortenaneurysma angeboten?",
    "options": {
      "A": "Frauen ab 50 Jahren",
      "B": "Rauchern ab 45 Jahren, unabhängig vom Geschlecht",
      "C": "Männern und Frauen ab 75 Jahren",
      "D": "Männern ab 65 Jahren"
    },
    "answer": "D",
    "explanation": "Das einmalige Ultraschallscreening auf ein Bauchaortenaneurysma ist eine Kassenleistung für Männer ab 65 Jahren. Frauen haben ein geringeres Risiko, daher besteht hier kein Screening.",
    "id": 729
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Für welche Altersgruppe und in welchem Intervall wird das organisierte Mammographie-Screening in Deutschland angeboten?",
    "options": {
      "A": "Frauen von 50 bis 75 Jahren im Abstand von zwei Jahren",
      "B": "Frauen ab 30 Jahren in jährlichem Abstand",
      "C": "Frauen von 45 bis 65 Jahren im Abstand von drei Jahren",
      "D": "Frauen von 40 bis 60 Jahren im Abstand von einem Jahr"
    },
    "answer": "A",
    "explanation": "Das Mammographie-Screening-Programm lädt Frauen im Alter von 50 bis 75 Jahren alle zwei Jahre ein. Jüngere Frauen werden nur bei besonderem Risiko untersucht.",
    "id": 730
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Welche Zervixkarzinom-Früherkennung steht Frauen ab 35 Jahren zu?",
    "options": {
      "A": "Eine Kolposkopie im Abstand von fünf Jahren ohne weitere Tests",
      "B": "Ein kombinierter HPV-Test und Zytologie im Abstand von drei Jahren",
      "C": "Eine jährliche Zytologie wie in der Altersgruppe von 20 bis 34 Jahren",
      "D": "Ein Ultraschall der Gebärmutter im Abstand von zwei Jahren"
    },
    "answer": "B",
    "explanation": "Ab 35 Jahren wird alle drei Jahre ein Ko-Test aus HPV-Test und Zytologie angeboten, davor ab 20 Jahren eine jährliche Zytologie. Kolposkopie und Ultraschall gehören nicht zur Regelfrüherkennung.",
    "id": 731
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ab wie vielen dauerhaft eingenommenen verordneten Arzneimitteln besteht für gesetzlich Versicherte Anspruch auf einen Medikationsplan?",
    "options": {
      "A": "Ab zehn Arzneimitteln, die gleichzeitig eingenommen werden",
      "B": "Ab zwei Arzneimitteln, auch wenn sie kurzzeitig verordnet wurden",
      "C": "Ab drei systemisch wirkenden Arzneimitteln",
      "D": "Ab fünf Arzneimitteln, wenn mindestens ein Opioid darunter ist"
    },
    "answer": "C",
    "explanation": "Wer dauerhaft mindestens drei verordnete systemisch wirkende Arzneimittel anwendet, hat nach dem Sozialgesetzbuch Anspruch auf einen Medikationsplan. Er wird vom Arzt erstellt und bei Änderungen aktualisiert.",
    "id": 732
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 84-jährige Patientin nimmt zwölf Medikamente, ist mehrfach gestürzt und hat Schwindel. Welche Maßnahme steht zuerst an?",
    "options": {
      "A": "Ein Verbot der Bewegung, damit weitere Stürze sicher ausbleiben",
      "B": "Eine Verstärkung der Therapie, damit alle Begleiterkrankungen optimal behandelt sind",
      "C": "Eine Röntgenserie der Knochen und Gelenke, bevor weitere Maßnahmen besprochen werden",
      "D": "Eine Medikationsüberprüfung mit Absetzen nicht mehr notwendiger Wirkstoffe"
    },
    "answer": "D",
    "explanation": "Bei Polypharmazie und Stürzen sollte zuerst die Medikation systematisch überprüft werden, zum Beispiel mit PRISCUS-Liste oder STOPP/START-Kriterien. Das Absetzen sturzfördernder Wirkstoffe senkt das Risiko. Bewegungsverbot erhöht Sturzgefahr und Muskelabbau.",
    "id": 733
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein Hausarzt nimmt am Vertrag zur hausarztzentrierten Versorgung nach § 73b SGB V teil. Was bedeutet das für Patienten?",
    "options": {
      "A": "Sie verzichten auf freie Arztwahl und wechseln jährlich zu einer anderen Praxis",
      "B": "Sie schreiben sich bei ihm ein, er koordiniert die Behandlung und überweist gezielt",
      "C": "Sie dürfen Fachärzte ohne Überweisung aufsuchen und erhalten dafür Bonuszahlungen",
      "D": "Sie zahlen Privatrechnungen, die später von der Krankenkasse erstattet werden"
    },
    "answer": "B",
    "explanation": "In der hausarztzentrierten Versorgung wählt der Versicherte einen Hausarzt als Lotsen und nimmt Fachärzte in der Regel auf Überweisung in Anspruch. Dafür bestehen zusätzliche Leistungen. Ein Wechsel ist nach bestimmten Fristen möglich.",
    "id": 734
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 78-jährige Frau ist mehrfach gestürzt. Welches einfache Testverfahren eignet sich in der Hausarztpraxis zur Einschätzung des Sturzrisikos?",
    "options": {
      "A": "Der Timed-Up-and-Go-Test mit Aufstehen, Gehen und Zurückkehren",
      "B": "Der Epworth-Fragebogen zur Beurteilung der Tagesmüdigkeit",
      "C": "Der Mini-Cog zur Beurteilung der Merkfähigkeit und des Uhrentests",
      "D": "Der Schellong-Test zur Messung von Pulswellen im Liegen"
    },
    "answer": "A",
    "explanation": "Der Timed-Up-and-Go-Test ist ein schnell durchführbarer Test, der Mobilität und Sturzrisiko erfasst. Ergänzend werden Medikamente, Sehfähigkeit, Umgebung und Vitamin-D-Status geprüft. Die anderen Tests haben andere Ziele.",
    "id": 735
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 74-jährige Patientin wird von der Tochter wegen zunehmender Vergesslichkeit vorgestellt. Welche Basisdiagnostik gehört zur Abklärung einer Demenz?",
    "options": {
      "A": "Ein Lungenfunktionstest und ein Belastungs-EKG, um kardiale Ursachen zu klären",
      "B": "Eine Bildgebung des Schädels mit MRT, bei der weitere Tests dann entfallen",
      "C": "Eine PET-Untersuchung und eine Lumbalpunktion als erste Schritte der Abklärung",
      "D": "Kognitiver Test (MMST oder DemTect), Depressionsscreening, Labor mit TSH und Vitamin B12"
    },
    "answer": "D",
    "explanation": "Die Basisdiagnostik umfasst Anamnese mit Fremdanamnese, kognitive Tests, Depressionsabklärung und Labor, um reversible Ursachen wie Schilddrüsenstörungen oder Vitamin-B12-Mangel zu erkennen. Aufwendige Verfahren sind nicht routinemäßig nötig.",
    "id": 736
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 71-jähriger Mann mit Vorhofflimmern, Hypertonie und Diabetes hat einen CHA2DS2-VASc-Score von 3. Was ist zu tun?",
    "options": {
      "A": "Orale Antikoagulation ist indiziert, bevorzugt mit einem DOAK",
      "B": "Eine Rhythmuskontrolle ersetzt bei diesem Patienten die Antikoagulation",
      "C": "Ein Thrombozytenaggregationshemmer genügt zur Schlaganfallprävention bei diesem Score",
      "D": "Eine Antikoagulation wird erst nach dem ersten Schlaganfall begonnen"
    },
    "answer": "A",
    "explanation": "Ab einem Score von 2 beim Mann ist die orale Antikoagulation indiziert, DOAK sind in der Regel Vitamin-K-Antagonisten vorzuziehen. Thrombozytenhemmer sind unwirksamer, und auch nach Rhythmuskontrolle bleibt die Antikoagulation bei hohem Risiko bestehen.",
    "id": 737
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 80-jähriger Patient erhält ein DOAK, sein Serumkreatinin steigt nach einem Infekt deutlich an. Was ist zu tun?",
    "options": {
      "A": "Die Dosis erhöhen, weil die Wirkung bei sinkender Nierenfunktion nachlässt",
      "B": "Die Nierenfunktion neu bewerten und Dosis oder Wirkstoff anpassen",
      "C": "Auf ein Vitamin-K-Antagonist umstellen, ohne den INR-Wert zu kontrollieren",
      "D": "Die Dosierung beibehalten, weil Nierenwerte bei DOAK keine Rolle spielen"
    },
    "answer": "B",
    "explanation": "DOAK werden unterschiedlich stark renal eliminiert, bei sinkender Clearance steigt das Blutungsrisiko. Daher sind regelmäßige Kontrollen der Nierenfunktion nötig und Dosis oder Wirkstoff anzupassen. Eine Erhöhung wäre gefährlich.",
    "id": 738
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein Patient mit bekannter Herzinsuffizienz soll sein Gewicht täglich kontrollieren. Ab welcher Zunahme sollte er sich ärztlich melden?",
    "options": {
      "A": "Bei mehr als einem Kilogramm Zunahme innerhalb von sechs Monaten",
      "B": "Bei einer Gewichtsabnahme von mehr als 500 Gramm innerhalb von einem Tag",
      "C": "Bei mehr als zwei Kilogramm Zunahme innerhalb von drei Tagen",
      "D": "Bei mehr als fünf Kilogramm Zunahme innerhalb von vier Wochen"
    },
    "answer": "C",
    "explanation": "Eine rasche Gewichtszunahme von mehr als etwa zwei Kilogramm in drei Tagen deutet auf eine Flüssigkeitsretention und Dekompensation hin. Der Patient soll dann Rücksprache halten. Langsame Veränderungen spiegeln eher Fett oder Muskelmasse.",
    "id": 739
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 66-jähriger Raucher hat chronischen Husten. Was ist zur Diagnose einer COPD erforderlich?",
    "options": {
      "A": "Ein positiver Raucherstatus in Verbindung mit Husten am Morgen",
      "B": "Spirometrie mit FEV1/FVC unter 0,7 nach Bronchodilatator",
      "C": "Eine Blutgasanalyse in Ruhe, die eine Hypoxämie zeigt",
      "D": "Ein Röntgenbild des Thorax, das ein Emphysem eindeutig belegt"
    },
    "answer": "B",
    "explanation": "Die COPD wird durch eine nicht vollständig reversible Atemwegsobstruktion in der Spirometrie gesichert, FEV1/FVC unter 0,7 nach Bronchodilatation. Ein Röntgenbild oder Symptome allein reichen nicht aus.",
    "id": 740
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Welche Aussage zur Asthmatherapie bei Erwachsenen entspricht der aktuellen Leitlinienempfehlung?",
    "options": {
      "A": "Eine Bedarfsmedikation mit kurzwirksamem Beta-2-Agonisten allein wird nicht mehr empfohlen",
      "B": "Inhalative Steroide werden wegen der Nebenwirkungen erst nach Versagen oraler Steroide eingesetzt",
      "C": "Orale Steroide sind für die Dauertherapie des Asthmas Standard",
      "D": "Ein kurzwirksamer Beta-2-Agonist bleibt bei allen Asthmaformen die Monotherapie der Wahl"
    },
    "answer": "A",
    "explanation": "Nach GINA und Nationaler Versorgungsleitlinie wird die SABA-Monotherapie nicht mehr empfohlen, weil sie die Entzündung nicht behandelt. Inhalative Steroide, teils mit Formoterol als Bedarfsmedikation, sind die Basis. Orale Steroide sind Ausnahmen.",
    "id": 741
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine Patientin mit weit fortgeschrittener Krebserkrankung wünscht Versorgung zu Hause bei komplexen Symptomen. Was kann der Hausarzt verordnen?",
    "options": {
      "A": "Eine hausärztliche Standardvisite, da Palliativversorgung stationär erfolgen muss",
      "B": "Eine Rehabilitationsmaßnahme in einer stationären Einrichtung für sechs Wochen",
      "C": "Eine Verordnung von Haushaltshilfe ohne weitere medizinische Betreuung",
      "D": "Die spezialisierte ambulante Palliativversorgung (SAPV) nach § 37b SGB V"
    },
    "answer": "D",
    "explanation": "Die SAPV ist eine Leistung der gesetzlichen Krankenversicherung für Menschen mit begrenzter Lebenserwartung und besonders aufwendigem Versorgungsbedarf. Sie wird ärztlich verordnet und ermöglicht Betreuung im häuslichen Umfeld.",
    "id": 742
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein Hausarzt soll bei einem verstorbenen Patienten die Leichenschau durchführen. Wie wird eine Todesart eingeordnet, wenn die Umstände unklar sind?",
    "options": {
      "A": "Als „natürlich“, weil der Patient alt war und Vorerkrankungen hatte",
      "B": "Als „nicht natürlich“, jedoch ohne Mitteilung an Behörden",
      "C": "Als „ungeklärt“ mit der Folge, dass die Polizei zu verständigen ist",
      "D": "Der Eintrag bleibt offen, bis die Angehörigen zustimmen"
    },
    "answer": "C",
    "explanation": "Bei der Leichenschau wird zwischen natürlicher, nicht natürlicher und ungeklärter Todesart unterschieden. Bei ungeklärter oder nicht natürlicher Todesart ist nach Landesrecht die Polizei zu verständigen. Alter allein begründet keine natürliche Todesart.",
    "id": 743
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 59-jähriger Mann berichtet über Müdigkeit seit zwei Monaten. Welches Vorgehen ist in der Hausarztpraxis sinnvoll?",
    "options": {
      "A": "Ein Ganzkörper-MRT und ein breites Tumormarker-Screening zur Sicherheit",
      "B": "Eine Verordnung von Eisen und Vitaminpräparaten ohne weitere Untersuchung",
      "C": "Eine Überweisung zur stationären Aufnahme zur Komplettdiagnostik",
      "D": "Anamnese, Untersuchung, Depressionsscreening und gezieltes Basislabor"
    },
    "answer": "D",
    "explanation": "Müdigkeit hat meist psychosoziale oder funktionelle Ursachen. Empfohlen werden Anamnese, Untersuchung, Depressionsscreening und gezielte Basislaborwerte. Breite Bildgebung und Tumormarker haben eine geringe Trefferquote und führen zu Überdiagnostik.",
    "id": 744
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 70-jährige Patientin hat in sechs Monaten ungewollt acht Kilogramm abgenommen. Welche Bewertung ist richtig?",
    "options": {
      "A": "Ein Gewichtsverlust im Alter ist normal und bedarf keiner weiteren Diagnostik",
      "B": "Der Verlust ist unbedenklich, sofern der Appetit erhalten ist",
      "C": "Ein ungewollter Verlust von mehr als fünf Prozent in sechs bis zwölf Monaten verlangt Abklärung",
      "D": "Die Diagnose ist eine Essstörung, daher ist eine Psychotherapie einzuleiten"
    },
    "answer": "C",
    "explanation": "Ein ungewollter Gewichtsverlust von mehr als fünf Prozent in sechs bis zwölf Monaten ist ein Warnzeichen und verlangt eine Abklärung auf Tumorerkrankungen, endokrine, gastrointestinale und psychische Ursachen. Er ist im Alter nicht normal.",
    "id": 745
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Welche Impfungen empfiehlt die STIKO Personen ab 60 Jahren in der Regel?",
    "options": {
      "A": "Alle fünf Jahre gegen Masern, einmalig gegen Gelbfieber",
      "B": "Jährlich Influenza, einmalig Pneumokokken und Herpes zoster",
      "C": "Gegen Windpocken und Keuchhusten in jährlichem Abstand",
      "D": "Jährlich gegen Tetanus und Diphtherie, zusätzlich gegen Hepatitis A"
    },
    "answer": "B",
    "explanation": "Die STIKO empfiehlt ab 60 Jahren die jährliche Influenzaimpfung, eine Pneumokokken-Impfung und die Impfung gegen Herpes zoster mit dem Totimpfstoff. Tetanus und Diphtherie werden alle zehn Jahre aufgefrischt.",
    "id": 746
  },
  {
    "domain": "allgemeinmedizin",
    "question": "In welchem Abstand wird bei Erwachsenen die Auffrischung gegen Tetanus und Diphtherie empfohlen, und was gilt für Pertussis?",
    "options": {
      "A": "Alle zehn Jahre, einmal mit Pertussis-Komponente",
      "B": "Einmalig im Leben, Pertussis alle fünf Jahre",
      "C": "Alle zwei Jahre, Pertussis wird bei Erwachsenen nicht empfohlen",
      "D": "Alle zwanzig Jahre, Pertussis wird jährlich aufgefrischt"
    },
    "answer": "A",
    "explanation": "Td wird alle zehn Jahre aufgefrischt, bei der nächsten fälligen Auffrischung einmalig mit Pertussis-Komponente (Tdap). Besonders wichtig ist das für enge Kontaktpersonen von Säuglingen.",
    "id": 747
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein Patient berichtet von gedrückter Stimmung, Schlafstörung und Interessenverlust seit mehr als zwei Wochen. Welches Instrument unterstützt die Erfassung in der Hausarztpraxis?",
    "options": {
      "A": "Der CAGE-Fragebogen zur Beurteilung des Alkoholkonsums",
      "B": "Der PHQ-9 als Fragebogen zur Schwere depressiver Symptome",
      "C": "Der MMST zur Beurteilung von Merkfähigkeit und Orientierung",
      "D": "Der Barthel-Index zur Beurteilung der Alltagsfähigkeiten"
    },
    "answer": "B",
    "explanation": "Der PHQ-9 erfasst die Kriterien einer depressiven Episode und die Schwere. Als Kurzfilter dient der PHQ-2. Der MMST prüft Kognition, CAGE den Alkoholkonsum, der Barthel-Index die Selbstständigkeit.",
    "id": 748
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Wie lässt sich ein riskanter Alkoholkonsum in der Hausarztpraxis kurz erfassen und beeinflussen?",
    "options": {
      "A": "Mit einer Leberbiopsie bei Patienten mit regelmäßigem Alkoholkonsum",
      "B": "Mit einer Entzugsbehandlung im Krankenhaus als erste Maßnahme",
      "C": "Mit einer Mitteilung an den Arbeitgeber, damit dieser eingreifen kann",
      "D": "AUDIT-C als Screening, bei Auffälligkeit eine Kurzintervention"
    },
    "answer": "D",
    "explanation": "Der AUDIT-C ist ein kurzes Screeninginstrument. Bei auffälligem Ergebnis ist eine motivierende Kurzintervention wirksam. Eine Biopsie oder stationäre Aufnahme ist nicht der erste Schritt, und der Arbeitgeber darf nicht ohne Einwilligung informiert werden.",
    "id": 749
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 55-jährige Raucherin möchte aufhören. Welche Beratung ist in der Hausarztpraxis angemessen?",
    "options": {
      "A": "Kurzberatung nach dem 5-A-Schema, Angebot von Nikotinersatz oder Verhaltenstherapie",
      "B": "Die Empfehlung, abrupt aufzuhören und keine Hilfe in Anspruch zu nehmen",
      "C": "Der Hinweis, dass Aufhören nach dreißig Jahren Rauchen keinen Nutzen mehr hat",
      "D": "Der Wechsel auf Zigarren, die weniger schädlich sind"
    },
    "answer": "A",
    "explanation": "Die Kurzberatung (Ask, Advise, Assess, Assist, Arrange) erhöht die Abstinenzrate. Medikamentöse Unterstützung wie Nikotinersatz und Verhaltenstherapie steigern den Erfolg. Aufhören nützt in jedem Alter, und Zigarren sind nicht unbedenklicher.",
    "id": 750
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 52-jähriger Mann hat einen 10-Jahres-Risikowert für kardiovaskuläre Ereignisse von 12 Prozent und LDL-Cholesterin von 160 mg/dl. Welche Entscheidungshilfe ist nützlich?",
    "options": {
      "A": "Eine Verordnung von Statinen ohne ein Gespräch über Nutzen und Nebenwirkungen",
      "B": "Ein CT des Herzens zur Bestimmung des Kalziumscores bei Patienten ohne Beschwerden",
      "C": "Ein Risikorechner wie ARRIBA oder SCORE2 zur gemeinsamen Entscheidung über Statine",
      "D": "Eine Entscheidung nach dem LDL-Wert, ohne das Gesamtrisiko zu berücksichtigen"
    },
    "answer": "C",
    "explanation": "Die Entscheidung über eine Prävention richtet sich nach dem Gesamtrisiko, das mit Rechnern wie ARRIBA oder SCORE2 geschätzt wird, und wird gemeinsam mit dem Patienten getroffen. Ein einzelner LDL-Wert genügt nicht, und ein Herz-CT ist keine Routine.",
    "id": 751
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein Patient hat plötzlich Drehschwindel beim Umdrehen im Bett, der nur wenige Sekunden anhält, ohne neurologische Ausfälle. Welche Therapie ist am ehesten wirksam?",
    "options": {
      "A": "Ein MRT des Schädels vor Beginn der Behandlung",
      "B": "Eine Bettruhe über eine Woche mit Vermeidung von Kopfbewegungen",
      "C": "Die Gabe von Dimenhydrinat über mehrere Wochen als Dauertherapie",
      "D": "Ein Lagerungsmanöver nach Epley bei benignem paroxysmalem Lagerungsschwindel"
    },
    "answer": "D",
    "explanation": "Kurze, lagerungsabhängige Schwindelattacken sprechen für einen benignen paroxysmalen Lagerungsschwindel. Befreiungsmanöver wie das Epley-Manöver sind wirksam, Antivertiginosa sind ungeeignet, und Bettruhe verzögert die Gewöhnung.",
    "id": 752
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Welches Formular verwendet die Hausärztin in der Regel, um eine medizinische Rehabilitation für einen Patienten zu beantragen?",
    "options": {
      "A": "Das Muster 6 für Überweisungen",
      "B": "Das Muster 10 für Laboraufträge",
      "C": "Die Verordnung medizinischer Rehabilitation (Muster 61)",
      "D": "Das Muster 16 für Arzneiverordnungen zu Lasten der GKV"
    },
    "answer": "C",
    "explanation": "Die ärztliche Verordnung der medizinischen Rehabilitation erfolgt mit Muster 61, die Genehmigung trifft der Kostenträger. Muster 16 ist das Arzneimittelrezept, Muster 10 und 6 betreffen Labor und Überweisungen.",
    "id": 753
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Warum ist die Vortestwahrscheinlichkeit in der Hausarztpraxis für die Interpretation diagnostischer Tests wichtig?",
    "options": {
      "A": "Bei seltenen Erkrankungen liefert auch ein guter Test viele falsch positive Befunde",
      "B": "Weil die Sensitivität eines Tests mit sinkender Prävalenz zunimmt",
      "C": "Weil die Vortestwahrscheinlichkeit für den Hausarzt ohne Bedeutung bleibt",
      "D": "Weil in der Hausarztpraxis alle Tests falsch positiv ausfallen"
    },
    "answer": "A",
    "explanation": "Der positive Vorhersagewert hängt von der Prävalenz ab. In der Hausarztpraxis sind viele Erkrankungen selten, daher sinkt der Wert und unnötige Tests führen zu falschem Alarm. Sensitivität und Spezifität bleiben als Testeigenschaften gleich.",
    "id": 754
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 4-jähriges Kind hat Ohrenschmerzen und Fieber, die Trommelfellbefunde sprechen für eine akute Otitis media, der Allgemeinzustand ist gut. Welches Vorgehen ist leitliniengerecht?",
    "options": {
      "A": "Ein Cephalosporin der dritten Generation zur Vermeidung von Komplikationen",
      "B": "Schmerztherapie und abwartendes Beobachten über 48 bis 72 Stunden",
      "C": "Eine Überweisung zur Paracentese am selben Tag",
      "D": "Sofortige Gabe von Amoxicillin über zehn Tage bei Kindern mit Ohrenschmerzen"
    },
    "answer": "B",
    "explanation": "Bei unkomplizierter akuter Otitis media im Alter ab zwei Jahren ist die Beobachtung über 48 bis 72 Stunden mit Schmerzbehandlung gerechtfertigt. Antibiotika sind bei Verschlechterung oder Risikofaktoren indiziert.",
    "id": 755
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein 68-jähriger Mann hat eine Eisenmangelanämie ohne erkennbare Blutungsquelle. Welche Konsequenz ist richtig?",
    "options": {
      "A": "Eine alleinige Eisensubstitution über drei Monate ohne weitere Diagnostik",
      "B": "Eine Knochenmarkpunktion als erste Maßnahme",
      "C": "Magen-Darm-Abklärung mit Gastroskopie und Koloskopie zum Ausschluss eines Tumors",
      "D": "Eine Ernährungsberatung als Ursache der Anämie"
    },
    "answer": "C",
    "explanation": "Bei älteren Männern ist eine Eisenmangelanämie bis zum Beweis des Gegenteils Zeichen eines Blutverlusts aus dem Magen-Darm-Trakt. Gastroskopie und Koloskopie klären Tumoren oder Ulzera. Eine reine Substitution würde die Ursache übersehen.",
    "id": 756
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Ein Patient ist nach einem Schlaganfall pflegebedürftig geworden. Wie wird ein Pflegegrad eingeleitet?",
    "options": {
      "A": "Durch eine Mitteilung des Hausarztes an das Finanzamt",
      "B": "Durch eine Einweisung in ein Pflegeheim durch den Hausarzt",
      "C": "Durch eine ärztliche Verordnung auf Muster 16, die der Patient in der Apotheke einlöst",
      "D": "Antrag bei der Pflegekasse, danach begutachtet der Medizinische Dienst"
    },
    "answer": "D",
    "explanation": "Pflegeleistungen werden bei der Pflegekasse beantragt. Der Medizinische Dienst begutachtet Selbstständigkeit und Fähigkeiten und ordnet einen Pflegegrad zu. Der Hausarzt berät und stellt Befundberichte zur Verfügung.",
    "id": 757
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine Patientin äußert den Wunsch nach einer Antibiotikatherapie bei Erkältung. Welche Reaktion ist angemessen?",
    "options": {
      "A": "Erwartungen erfragen, über den viralen Verlauf aufklären, symptomatisch behandeln",
      "B": "Die Wünsche der Patientin ablehnen und das Gespräch beenden",
      "C": "Das Antibiotikum verordnen, um die Patientin zufriedenzustellen und die Bindung zu erhalten",
      "D": "Eine Überweisung zum HNO-Arzt ausstellen, damit dieser die Entscheidung trifft"
    },
    "answer": "A",
    "explanation": "Antibiotika wirken nicht bei viralen Infekten. Der Arzt klärt die Erwartungen, erklärt den Verlauf und bietet symptomatische Maßnahmen an, gegebenenfalls ein verzögertes Rezept. Eine unnötige Verordnung fördert Resistenzen.",
    "id": 758
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Eine 90-jährige Patientin mit Demenz und mehreren Erkrankungen hat Atemnot am Lebensende. Was ist palliativmedizinisch die erste Wahl zur Linderung?",
    "options": {
      "A": "Eine Bettruhe ohne Medikamente, damit die Atmung ruhiger wird",
      "B": "Ein niedrig dosiertes Opioid, etwa Morphin, bei Bedarf",
      "C": "Eine Intubation und Beatmung auf der Intensivstation",
      "D": "Eine Hochdosis-Benzodiazepintherapie ohne weitere Maßnahmen"
    },
    "answer": "B",
    "explanation": "Bei Atemnot im Palliativkontext sind niedrig dosierte Opioide das wirksamste Mittel, ergänzt durch nicht medikamentöse Maßnahmen und Betreuung der Angehörigen. Eine Intubation entspricht in aller Regel nicht den Behandlungszielen.",
    "id": 759
  },
  {
    "domain": "allgemeinmedizin",
    "question": "Welche Aussage zur Behandlung multimorbider älterer Patienten in der Hausarztpraxis ist am ehesten zutreffend?",
    "options": {
      "A": "Die Therapie richtet sich nach dem Alter und nicht nach den Wünschen der Patienten",
      "B": "Es werden möglichst viele Wirkstoffe angesetzt, damit kein Risiko übersehen wird",
      "C": "Alle Erkrankungen werden nach ihrer Einzelleitlinie behandelt, unabhängig von den übrigen Diagnosen",
      "D": "Therapieziele werden mit dem Patienten priorisiert und Leitlinien individuell angepasst"
    },
    "answer": "D",
    "explanation": "Bei Multimorbidität summieren sich Empfehlungen aus Einzelleitlinien zu unüberschaubarer Polypharmazie. Hausärzte priorisieren daher mit dem Patienten individuelle Ziele und passen Leitlinien an. Alter allein bestimmt die Therapie nicht.",
    "id": 760
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche präoperative Nüchternzeit gilt nach den aktuellen Empfehlungen für einen elektiven Eingriff bei einem gesunden Erwachsenen?",
    "options": {
      "A": "Zwölf Stunden für feste Nahrung und sechs Stunden für klare Flüssigkeiten",
      "B": "Vier Stunden für feste Nahrung und eine Stunde für klare Flüssigkeiten",
      "C": "Sechs Stunden für feste Nahrung und zwei Stunden für klare Flüssigkeiten",
      "D": "Acht Stunden für feste Nahrung und vier Stunden für klare Flüssigkeiten"
    },
    "answer": "C",
    "explanation": "Die Empfehlung lautet sechs Stunden ohne feste Nahrung und zwei Stunden ohne klare Flüssigkeit. Längeres Fasten bringt keinen Sicherheitsgewinn, sondern belastet den Patienten durch Durst und Hypoglykämie.",
    "id": 761
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Eine 66-jährige Patientin hat eine COPD GOLD 3 mit stabiler Dauertherapie, ist aber bei Alltagsaktivität eingeschränkt. Welcher ASA-Klasse entspricht sie?",
    "options": {
      "A": "ASA V, moribunder Patient, der ohne Operation nicht überleben wird",
      "B": "ASA II, leichte systemische Erkrankung ohne funktionelle Einschränkung",
      "C": "ASA IV, schwere systemische Erkrankung mit ständiger Lebensbedrohung",
      "D": "ASA III, schwere systemische Erkrankung mit Funktionseinschränkung"
    },
    "answer": "D",
    "explanation": "ASA III bezeichnet eine schwere Allgemeinerkrankung mit deutlicher Einschränkung, die nicht ständig lebensbedrohlich ist. ASA IV wäre etwa eine instabile Angina in Ruhe oder eine dekompensierte Herzinsuffizienz.",
    "id": 762
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Nach drei erfolglosen Intubationsversuchen lässt sich der Patient weder intubieren noch über Maske oder supraglottischen Atemweg oxygenieren, die Sättigung fällt auf 70 Prozent. Was ist der nächste Schritt?",
    "options": {
      "A": "Die Narkose vertiefen und die Beatmung mit einem Beatmungsbeutel fortsetzen, bis die Sättigung stabil ist",
      "B": "Weitere Intubationsversuche mit größerem Laryngoskopspatel, bis der Tubus korrekt platziert ist",
      "C": "Sofortiger Zugang durch den vorderen Hals mittels Koniotomie, da eine Oxygenierung anders nicht gelingt",
      "D": "Den Patienten aufwecken lassen und die Operation unabhängig vom Sauerstoffsättigungsverlauf vertagen"
    },
    "answer": "C",
    "explanation": "Bei der Situation can't intubate, can't oxygenate besteht akute Lebensgefahr. Die Leitlinien sehen den chirurgischen Zugang durch das Ligamentum cricothyroideum vor. Weitere Versuche und Abwarten verschlimmern die Hypoxie.",
    "id": 763
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche Kontraindikation gilt für Succinylcholin bei einer Rapid Sequence Induction?",
    "options": {
      "A": "Eine bekannte Allergie gegen Penicillin, weil Succinylcholin eine Kreuzreaktion mit Betalaktamen zeigt",
      "B": "Ein Alter unter 80 Jahren, weil die Wirkung bei jüngeren Patienten unzuverlässig ist",
      "C": "Ein normaler Kaliumspiegel mit Diabetes mellitus Typ 2 ohne Folgeerkrankungen",
      "D": "Hyperkaliämie, Verbrennungen nach der Frühphase oder Muskeldystrophie, da eine gefährliche Kaliumfreisetzung droht"
    },
    "answer": "D",
    "explanation": "Succinylcholin depolarisiert die Endplatte und setzt Kalium frei. Bei Hyperkaliämie, Muskeldystrophie oder lange zurückliegender Verbrennung kann das zu Herzstillstand führen. Rocuronium mit Sugammadex ist die Alternative.",
    "id": 764
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Während einer Narkose mit Sevofluran steigt das endtidale CO2 rasch auf 75 mmHg, die Herzfrequenz auf 140 pro Minute, die Körpertemperatur steigt, der Masseter ist rigide. Welche Therapie ist erforderlich?",
    "options": {
      "A": "Magnesium als Bolus geben und den Patienten spontan atmen lassen, bis sich die Werte bessern",
      "B": "Paracetamol rektal geben und die Operation unverändert fortsetzen, bis die Temperatur sinkt",
      "C": "Sevofluran vertiefen und Succinylcholin geben, damit sich der Muskeltonus normalisiert",
      "D": "Triggersubstanzen stoppen, mit Sauerstoff hyperventilieren und Dantrolen 2,5 mg/kg intravenös geben"
    },
    "answer": "D",
    "explanation": "Das Bild entspricht einer malignen Hyperthermie. Volatile Anästhetika und Succinylcholin lösen sie aus, Dantrolen ist das spezifische Antidot. Zusätzlich wird gekühlt und der Verlauf intensivmedizinisch überwacht.",
    "id": 765
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Nach Anlage eines Plexusblocks klagt eine Patientin über Metallgeschmack, Krämpfe und fällt in Bewusstlosigkeit, das EKG zeigt eine Verbreiterung des QRS-Komplexes. Was ist die spezifische Therapie?",
    "options": {
      "A": "Hochdosiertes Adrenalin 1 mg als Bolus und Atropin, bis die Herzfrequenz über 100 liegt",
      "B": "Flumazenil als Antidot, weil die Symptome auf eine Benzodiazepinwirkung zurückgehen",
      "C": "Naloxon intravenös, weil die Symptome typischerweise auf eine Opioidüberdosierung zurückgehen",
      "D": "Lipidemulsion 20 Prozent als Bolus von 1,5 ml/kg"
    },
    "answer": "D",
    "explanation": "Die Symptome entsprechen einer systemischen Lokalanästhetika-Intoxikation (LAST). Lipidemulsion bindet das Lokalanästhetikum, parallel werden Krampf und Kreislaufstillstand behandelt, Adrenalin wird niedrig dosiert.",
    "id": 766
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient erhält 40 mg Enoxaparin zur Thromboseprophylaxe, die letzte Gabe war um 08:00 Uhr. Wann ist nach den üblichen Empfehlungen eine Spinalanästhesie frühestens möglich?",
    "options": {
      "A": "Frühestens 48 Stunden nach der Gabe, also am übernächsten Tag um 08:00 Uhr",
      "B": "Frühestens zwölf Stunden nach der prophylaktischen Dosis, also ab 20:00 Uhr",
      "C": "Frühestens zwei Stunden nach der Gabe, also ab 10:00 Uhr",
      "D": "Sofort, weil niedermolekulare Heparine in prophylaktischer Dosis keinen Einfluss haben"
    },
    "answer": "B",
    "explanation": "Vor neuraxialen Punktionen gilt nach prophylaktischer NMH-Gabe ein Abstand von zwölf Stunden, nach therapeutischer Dosis von 24 Stunden. Der Abstand verringert das Risiko eines spinalen Hämatoms.",
    "id": 767
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Eine Patientin mit Spinalanästhesie-Wunsch nimmt Phenprocoumon, die aktuelle INR beträgt 2,4. Wie ist die Situation zu bewerten?",
    "options": {
      "A": "Die Spinalanästhesie ist möglich, wenn zusätzlich Acetylsalicylsäure gegeben wird",
      "B": "Die Spinalanästhesie ist möglich, wenn die Punktion mit einer dünneren Nadel erfolgt",
      "C": "Die Spinalanästhesie ist kontraindiziert, da das Hämatomrisiko bei therapeutischer INR zu hoch ist",
      "D": "Die Spinalanästhesie ist problemlos möglich, weil die INR unter 3,0 liegt"
    },
    "answer": "C",
    "explanation": "Neuraxiale Verfahren erfordern normale Gerinnung, üblich ist eine INR von höchstens 1,4. Bei INR 2,4 droht ein spinales Hämatom mit Querschnittsrisiko, deshalb wird ein anderes Verfahren gewählt oder die Antikoagulation angepasst.",
    "id": 768
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Eine Nichtraucherin mit Reisekrankheit in der Anamnese erhält eine Allgemeinanästhesie, postoperativ sind Opioide geplant. Welcher Apfel-Score und welche Konsequenz ergeben sich?",
    "options": {
      "A": "Score 1 mit etwa 10 Prozent Risiko, eine ausschließliche Beobachtung genügt",
      "B": "Score 3 mit etwa 20 Prozent Risiko, die Prophylaxe ist auf Wunsch der Patientin sinnvoll",
      "C": "Score 4 mit etwa 80 Prozent Risiko",
      "D": "Score 2 mit etwa 40 Prozent Risiko, eine Prophylaxe ist nicht erforderlich"
    },
    "answer": "C",
    "explanation": "Der Apfel-Score zählt weibliches Geschlecht, Nichtrauchen, frühere Übelkeit oder Reisekrankheit und postoperative Opioide. Vier Punkte entsprechen etwa 80 Prozent Risiko, daher ist eine Kombinationsprophylaxe sinnvoll.",
    "id": 769
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche Instrumente werden zum Delir-Screening bei beatmeten Intensivpatienten empfohlen?",
    "options": {
      "A": "Der Apgar-Score, der die Wachheit des Patienten im Verlauf abbildet",
      "B": "Der Glasgow-Coma-Scale als einziges Werkzeug, da er Delir zuverlässig erfasst",
      "C": "Der Mini-Mental-Status-Test, der auch bei beatmeten Patienten gut durchführbar ist",
      "D": "Der CAM-ICU oder die Intensive Care Delirium Screening Checklist"
    },
    "answer": "D",
    "explanation": "CAM-ICU und ICDSC sind validierte Screeninginstrumente für Patienten auf der Intensivstation, auch bei Beatmung. Der Mini-Mental-Test verlangt verbale Antworten und ist hier ungeeignet.",
    "id": 770
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welches Sedierungsziel empfiehlt die S3-Leitlinie bei beatmeten Intensivpatienten ohne besondere Indikation für tiefe Sedierung?",
    "options": {
      "A": "Wache, kooperative oder leicht sedierte Patienten, entsprechend RASS 0 bis minus 1",
      "B": "Eine tiefe Sedierung mit RASS minus 4 bis minus 5 über die gesamte Beatmungsdauer",
      "C": "Eine wechselnde Sedierung ohne festes Ziel, die sich nach dem Pflegeaufwand richtet",
      "D": "Eine Sedierung mit RASS plus 2 bis plus 3, um Agitation zu vermeiden"
    },
    "answer": "A",
    "explanation": "Leichte Sedierung verkürzt die Beatmungsdauer und senkt das Delirrisiko. Tiefe Sedierung bleibt besonderen Indikationen wie schwerem ARDS oder erhöhtem Hirndruck vorbehalten.",
    "id": 771
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient hat akute Dyspnoe innerhalb einer Woche, bilaterale Verschattungen und ein PaO2/FiO2-Verhältnis von 85 mmHg bei PEEP 10 cmH2O. Welche Einstufung nach der Berlin-Definition trifft zu?",
    "options": {
      "A": "Schweres ARDS, da das Verhältnis unter 100 mmHg liegt",
      "B": "Mäßiges ARDS, da das Verhältnis zwischen 100 und 200 mmHg liegt",
      "C": "Kein ARDS, weil ein Wert unter 100 mmHg ein Lungenödem kardialer Ursache anzeigt",
      "D": "Mildes ARDS, da das Verhältnis zwischen 200 und 300 mmHg liegt"
    },
    "answer": "A",
    "explanation": "Die Berlin-Definition stuft nach PaO2/FiO2 bei PEEP von mindestens 5 cmH2O: mild 200 bis 300, moderat 100 bis 200, schwer 100 oder darunter. Der Wert von 85 ist schwer.",
    "id": 772
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient (Körpergröße 180 cm, männlich) mit ARDS wird lungenprotektiv beatmet. Das ideale Körpergewicht beträgt 75 kg. Welches Tidalvolumen entspricht 6 ml/kg?",
    "options": {
      "A": "450 ml",
      "B": "750 ml",
      "C": "600 ml",
      "D": "300 ml"
    },
    "answer": "A",
    "explanation": "6 ml/kg mal 75 kg ergibt 450 ml. Das Tidalvolumen richtet sich nach dem idealen und nicht nach dem tatsächlichen Körpergewicht, zusätzlich soll der Plateaudruck 30 cmH2O nicht überschreiten.",
    "id": 773
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Bei einem Patienten mit schwerem ARDS liegt trotz lungenprotektiver Beatmung das PaO2/FiO2-Verhältnis unter 150 mmHg. Welche Maßnahme senkt nachweislich die Letalität?",
    "options": {
      "A": "Oberkörperhochlagerung auf 90 Grad über den gesamten Tag",
      "B": "Kurze Bauchlagerung über eine Stunde, die täglich mehrfach wiederholt wird",
      "C": "Hochdosierte systemische Glucocorticoide zur Vermeidung einer Lungenfibrose",
      "D": "Bauchlagerung über viele Stunden täglich, mindestens zwölf bis sechzehn Stunden"
    },
    "answer": "D",
    "explanation": "Randomisierte Studien zeigen einen Überlebensvorteil durch lange Bauchlagerung bei schwerem ARDS. Kurze Sitzungen erreichen den Effekt nicht, die Tidalvolumina bleiben dabei lungenprotektiv.",
    "id": 774
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient hat eine Pneumonie, Laktat 4,5 mmol/l und trotz 30 ml/kg Kristalloid einen mittleren arteriellen Druck von 55 mmHg. Welche Definition und Therapie treffen zu?",
    "options": {
      "A": "Septischer Schock; Vasopressin als Monotherapie, weil Noradrenalin dabei kontraindiziert ist",
      "B": "Septischer Schock; Noradrenalin als Vasopressor der ersten Wahl zur Anhebung des MAP auf mindestens 65 mmHg",
      "C": "Hypovolämischer Schock; weitere Volumengabe bis zu 100 ml/kg ohne Vasopressor",
      "D": "Sepsis ohne Schock; Dopamin in niedriger Dosis als Mittel der ersten Wahl bei jedem Blutdruckabfall"
    },
    "answer": "B",
    "explanation": "Nach Sepsis-3 liegt ein septischer Schock vor, wenn trotz Volumen Vasopressoren für MAP 65 mmHg und Laktat über 2 mmol/l bestehen. Noradrenalin ist der erste Vasopressor, Vasopressin wird ergänzend eingesetzt.",
    "id": 775
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Bei einem Patienten mit septischem Schock soll die kalkulierte Antibiotikatherapie begonnen werden. Wann ist die erste Gabe angezeigt?",
    "options": {
      "A": "Am nächsten Morgen zur regulären Visitenzeit, um die Therapie mit dem Team abzustimmen",
      "B": "Innerhalb von 12 Stunden, nachdem das Volumen aufgefüllt wurde",
      "C": "Möglichst früh, in der ersten Stunde nach Erkennen des Schocks, nach Blutkulturabnahme",
      "D": "Erst nach Eintreffen der mikrobiologischen Befunde nach 48 Stunden, um Resistenzen zu vermeiden"
    },
    "answer": "C",
    "explanation": "Beim septischen Schock sinkt das Überleben mit jeder Stunde Verzögerung der wirksamen Antibiotika. Blutkulturen sollen ohne wesentliche Verzögerung vorher abgenommen werden, warten auf Befunde ist ein Fehler.",
    "id": 776
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche Infusionslösung wird bei der Volumentherapie in der Sepsis bevorzugt?",
    "options": {
      "A": "Hydroxyethylstärke in hoher Dosierung",
      "B": "Gelatinehaltige Kolloide zur schnellen Volumenexpansion",
      "C": "Balancierte kristalloide Vollelektrolytlösung",
      "D": "Glucose 5 Prozent als Hauptlösung"
    },
    "answer": "C",
    "explanation": "Leitlinien empfehlen balancierte Kristalloide. Hydroxyethylstärke ist wegen Nierenschäden und Mortalität nicht empfohlen, Glucoselösungen verbleiben nicht im Intravasalraum.",
    "id": 777
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Noradrenalin-Perfusor enthält 5 mg in 50 ml (100 µg/ml). Ein Patient (80 kg) soll 0,1 µg/kg/min erhalten. Welche Laufrate ist einzustellen?",
    "options": {
      "A": "4,8 ml pro Stunde",
      "B": "8 ml pro Stunde",
      "C": "48 ml pro Stunde",
      "D": "0,48 ml pro Stunde"
    },
    "answer": "A",
    "explanation": "0,1 µg/kg/min mal 80 kg ergibt 8 µg pro Minute, also 480 µg pro Stunde. Bei 100 µg/ml entspricht das 4,8 ml pro Stunde.",
    "id": 778
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Die Blutgasanalyse eines Patienten mit Opioidüberdosierung zeigt pH 7,25, pCO2 60 mmHg und Bicarbonat 26 mmol/l. Welche Störung liegt vor?",
    "options": {
      "A": "Akute respiratorische Azidose ohne relevante metabolische Kompensation",
      "B": "Chronische respiratorische Azidose mit vollständiger Kompensation",
      "C": "Metabolische Azidose mit respiratorischer Kompensation",
      "D": "Respiratorische Alkalose mit metabolischer Gegenregulation"
    },
    "answer": "A",
    "explanation": "Der pH ist erniedrigt, der pCO2 erhöht, Bicarbonat nur leicht erhöht: das passt zu einer akuten respiratorischen Azidose. Bei chronischem Verlauf wäre Bicarbonat durch renale Kompensation deutlich höher.",
    "id": 779
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Eine Patientin mit Sepsis hat Na 140 mmol/l, Cl 100 mmol/l, Bicarbonat 14 mmol/l und Laktat 8 mmol/l. Wie groß ist die Anionenlücke und was folgt daraus?",
    "options": {
      "A": "26 mmol/l, erhöht, passend zu einer Laktatazidose",
      "B": "26 mmol/l, erhöht, passend zu einem Bicarbonatverlust über den Darm",
      "C": "12 mmol/l, normal, passend zu einer hyperchlorämischen Azidose",
      "D": "40 mmol/l, stark erhöht, passend zu einer Alkalose"
    },
    "answer": "A",
    "explanation": "Die Anionenlücke berechnet sich als Natrium minus Chlorid minus Bicarbonat, also 140 minus 100 minus 14 gleich 26. Der erhöhte Wert weist auf unbestimmte Anionen wie Laktat hin, nicht auf einen Bicarbonatverlust.",
    "id": 780
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient mit Kammerflimmern erhält die dritte Defibrillation ohne Wiederkehr eines Spontankreislaufs. Welche Medikamente sind nach den ERC-Leitlinien jetzt vorgesehen?",
    "options": {
      "A": "Atropin 3 mg und Calcium 1 g intravenös",
      "B": "Adrenalin 10 mg und Lidocain 200 mg intravenös",
      "C": "Adrenalin 1 mg und Amiodaron 300 mg intravenös",
      "D": "Natriumbicarbonat 100 mmol und Magnesium 4 g intravenös"
    },
    "answer": "C",
    "explanation": "Bei schockbarem Rhythmus werden Adrenalin 1 mg und Amiodaron 300 mg nach der dritten Schockabgabe gegeben. Atropin, Bicarbonat und Calcium gehören nicht zur Routine.",
    "id": 781
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient wird nach Reanimation komatös auf die Intensivstation aufgenommen. Welche Maßnahme ist in der Postreanimationsbehandlung vorgesehen?",
    "options": {
      "A": "Die Therapie nach 6 Stunden beenden, wenn die Pupillen noch weit und lichtstarr sind",
      "B": "Fieber aktiv vermeiden, den Blutdruck stabilisieren und die Prognose erst nach mindestens 72 Stunden beurteilen",
      "C": "Sofort hohe Dosen von Barbituraten zur Hirnprotektion geben, bis der Patient wach wird",
      "D": "Hyperoxie mit einem FiO2 von 1,0 über 48 Stunden, damit die Hirndurchblutung verbessert wird"
    },
    "answer": "B",
    "explanation": "Fieber verschlechtert das neurologische Ergebnis und wird verhindert. Hyperoxie ist schädlich, und die Prognose wird erst nach mindestens 72 Stunden anhand mehrerer Befunde beurteilt, früh gestellte Prognosen sind unsicher.",
    "id": 782
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche Hämodynamik spricht für einen kardiogenen Schock?",
    "options": {
      "A": "Hohes Herzzeitvolumen, niedriger zentraler Venendruck und niedriger systemischer Gefäßwiderstand",
      "B": "Normales Herzzeitvolumen, hoher zentraler Venendruck und niedriger systemischer Gefäßwiderstand",
      "C": "Niedriges Herzzeitvolumen, niedriger zentraler Venendruck und niedriger systemischer Gefäßwiderstand",
      "D": "Niedriges Herzzeitvolumen, hoher zentraler Venendruck und hoher systemischer Gefäßwiderstand"
    },
    "answer": "D",
    "explanation": "Beim kardiogenen Schock ist die Pumpleistung vermindert, das Blut staut sich zurück, und die Nachlast steigt kompensatorisch. Das hohe Herzzeitvolumen mit niedrigem Widerstand beschreibt den septischen Schock.",
    "id": 783
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein 68-jähriger Patient mit Sepsis ohne koronare Herzkrankheit hat einen Hb von 6,8 g/dl und ist hämodynamisch stabil. Welche Transfusionsstrategie ist leitliniengerecht?",
    "options": {
      "A": "Transfundieren erst bei einem Hb unter 5 g/dl, weil darunter Symptome entstehen",
      "B": "Erythrozytenkonzentrat transfundieren, restriktive Schwelle um 7 g/dl, Zielwert 7 bis 9 g/dl",
      "C": "Transfundieren bis ein Hb von 12 g/dl erreicht ist, weil höhere Werte die Überlebenschancen erhöhen",
      "D": "Nicht transfundieren, weil Anämie bei Sepsis keine Behandlung benötigt"
    },
    "answer": "B",
    "explanation": "Bei Intensivpatienten gilt eine restriktive Strategie mit Schwelle um 7 g/dl. Höhere Zielwerte verbessern das Ergebnis nicht, bei Patienten mit kardialer Ischämie wird eine höhere Schwelle erwogen.",
    "id": 784
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein polytraumatisierter Patient blutet massiv, die Verletzung liegt eine Stunde zurück. Welche Maßnahme senkt in diesem frühen Zeitfenster die Letalität?",
    "options": {
      "A": "Tranexamsäure 1 g über zehn Minuten, dann 1 g über acht Stunden",
      "B": "Desmopressin 0,3 µg/kg als Standardtherapie bei traumatischen Blutungen",
      "C": "Hochdosiertes Dexamethason, das die Gerinnung durch Gefäßabdichtung verbessert",
      "D": "Vitamin K 10 mg intravenös zur Stimulation der Gerinnung innerhalb von Minuten"
    },
    "answer": "A",
    "explanation": "Nach CRASH-2 senkt Tranexamsäure die Sterblichkeit bei Blutung, wenn sie früh gegeben wird, besonders innerhalb von drei Stunden. Vitamin K wirkt zu langsam, Desmopressin und Dexamethason haben keinen belegten Nutzen.",
    "id": 785
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche Konstellation ist eine akute Indikation zur Nierenersatztherapie bei einem Intensivpatienten?",
    "options": {
      "A": "Refraktäre Hyperkaliämie mit EKG-Veränderungen trotz medikamentöser Therapie",
      "B": "Kreatinin 2,0 mg/dl bei erhaltener Diurese und stabilem Kalium",
      "C": "Harnstoff von 120 mg/dl ohne Symptome und normaler Volumenstatus",
      "D": "Oligurie von 400 ml pro 24 Stunden bei normalem Kalium und pH"
    },
    "answer": "A",
    "explanation": "Dringliche Indikationen sind therapierefraktäre Hyperkaliämie, schwere Azidose, Volumenüberladung mit Lungenödem und urämische Komplikationen. Ein frühzeitiger Start ohne diese Zeichen verbessert das Überleben nicht.",
    "id": 786
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Bei welchem beatmeten Patienten ist eine medikamentöse Stressulkusprophylaxe am ehesten angezeigt?",
    "options": {
      "A": "Bei jedem Intensivpatienten ab dem ersten Tag unabhängig von Risikofaktoren",
      "B": "Bei Beatmung über 48 Stunden oder bei Gerinnungsstörung",
      "C": "Bei Patienten mit Kopfschmerzen, wegen des erhöhten Hirndrucks",
      "D": "Bei Patienten, die bereits enteral ernährt werden und stabil sind"
    },
    "answer": "B",
    "explanation": "Risikofaktoren für klinisch relevante Stressblutungen sind Beatmung über 48 Stunden und Koagulopathie. Bei fehlenden Risiken ist die Prophylaxe unnötig, da sie Nebenwirkungen wie Pneumonie begünstigt.",
    "id": 787
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Wann soll bei einem Intensivpatienten ohne Kontraindikation mit der Ernährung begonnen werden?",
    "options": {
      "A": "Erst nach der Extubation, da Sondenernährung bei Beatmung schadet",
      "B": "Sofort parenteral mit voller Kalorienzufuhr, auch bei instabilem Schock",
      "C": "Erst nach sieben Tagen, wenn die Akutphase abgeklungen ist",
      "D": "Innerhalb von 24 bis 48 Stunden enteral, sobald der Patient kreislaufstabil ist"
    },
    "answer": "D",
    "explanation": "Früh begonnene enterale Ernährung erhält die Darmbarriere und senkt Infektionen. Bei Schock mit hohem Katecholaminbedarf wird vorsichtig begonnen, volle Zufuhr wird schrittweise erreicht.",
    "id": 788
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welcher Blutzuckerzielbereich wird bei kritisch kranken Patienten empfohlen?",
    "options": {
      "A": "80 bis 110 mg/dl",
      "B": "60 bis 90 mg/dl",
      "C": "200 bis 250 mg/dl",
      "D": "140 bis 180 mg/dl"
    },
    "answer": "D",
    "explanation": "Eine moderate Einstellung ist sicherer als eine enge. Strenge Kontrolle auf Werte um 80 bis 110 mg/dl erhöht das Hypoglykämierisiko und die Sterblichkeit, wie die NICE-SUGAR-Studie zeigte.",
    "id": 789
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welcher Cuffdruck wird bei intubierten Patienten zur Vermeidung von Mikroaspiration und Trachealschäden angestrebt?",
    "options": {
      "A": "40 bis 50 cmH2O",
      "B": "5 bis 10 cmH2O",
      "C": "20 bis 30 cmH2O",
      "D": "60 bis 70 cmH2O"
    },
    "answer": "C",
    "explanation": "Ein Druck von 20 bis 30 cmH2O verhindert Sekretaspiration, ohne die Schleimhautdurchblutung zu gefährden. Höhere Werte können Trachealnekrosen verursachen, niedrigere erhöhen das Risiko ventilatorassoziierter Pneumonien.",
    "id": 790
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein beatmeter Patient atmet beim Spontanatmungsversuch 30 Mal pro Minute mit einem Atemzugvolumen von 250 ml. Wie ist der Rapid-Shallow-Breathing-Index und was bedeutet er?",
    "options": {
      "A": "8 pro Liter, normal, das Weaning gelingt in jedem Fall",
      "B": "120 pro Liter, hoch, ein Weaning-Versagen ist wahrscheinlich",
      "C": "7500 pro Liter, extrem hoch, die Berechnung ist ungültig",
      "D": "30 pro Liter, niedrig, die Extubation ist wahrscheinlich erfolgreich"
    },
    "answer": "B",
    "explanation": "Der Index ist Atemfrequenz geteilt durch Tidalvolumen in Litern: 30 geteilt durch 0,25 ergibt 120. Werte über etwa 105 sprechen für ein erhöhtes Risiko eines Weaning-Versagens.",
    "id": 791
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Wer darf nach der Richtlinie der Bundesärztekammer die Diagnostik des irreversiblen Hirnfunktionsausfalls durchführen?",
    "options": {
      "A": "Ein einzelner Arzt mit mindestens fünf Jahren Berufserfahrung in einer beliebigen Fachrichtung",
      "B": "Der Transplantationskoordinator gemeinsam mit einem Mitglied des Transplantationsteams",
      "C": "Zwei qualifizierte Fachärzte ohne Beteiligung an Entnahme oder Übertragung der Organe",
      "D": "Ein Arzt der Intensivstation, wenn die Angehörigen zugestimmt haben"
    },
    "answer": "C",
    "explanation": "Zwei unabhängig untersuchende, hierfür qualifizierte Fachärzte sind erforderlich, einer davon mit neurologischer oder neurochirurgischer Erfahrung. Sie dürfen weder an der Organentnahme noch an der Übertragung beteiligt sein.",
    "id": 792
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein bewusstloser Patient hat keine Erklärung zur Organspende hinterlassen. Wie wird in Deutschland verfahren?",
    "options": {
      "A": "Die Organentnahme erfolgt wegen der Widerspruchslösung ohne weitere Entscheidung",
      "B": "Die Angehörigen entscheiden nach dem mutmaßlichen Willen des Patienten",
      "C": "Die Entnahme ist ausgeschlossen, weil ein ausdrücklicher Organspendeausweis gilt",
      "D": "Der behandelnde Arzt entscheidet allein nach medizinischer Eignung der Organe"
    },
    "answer": "B",
    "explanation": "Bei fehlender Erklärung wird der mutmaßliche Wille anhand der Angehörigen ermittelt. Die Widerspruchslösung hat der Bundestag 2020 abgelehnt, die erweiterte Entscheidungslösung bleibt maßgeblich.",
    "id": 793
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein schwerkranker, nicht einwilligungsfähiger Patient hat eine Patientenverfügung, die lebensverlängernde Maßnahmen bei schwerster Hirnschädigung ablehnt. In welcher Reihenfolge wird bei einer Therapieentscheidung vorgegangen?",
    "options": {
      "A": "Erst die Kosten der Maßnahmen bewerten, dann über die Indikation entscheiden",
      "B": "Erst ärztliche Indikation prüfen, dann Patientenwillen feststellen und umsetzen",
      "C": "Erst die Wünsche der Angehörigen erfragen, dann den Patientenwillen als Randnotiz berücksichtigen",
      "D": "Erst die Therapie über Wochen fortführen, bis ein Gericht eine Entscheidung trifft"
    },
    "answer": "B",
    "explanation": "Nach § 1827 BGB prüft der Arzt die Indikation und bespricht sie mit dem Betreuer oder Bevollmächtigten. Dieser stellt anhand der Patientenverfügung fest, ob sie auf die Situation zutrifft, und setzt den Willen durch.",
    "id": 794
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche Auslöser sind die häufigsten Ursachen einer perioperativen anaphylaktischen Reaktion?",
    "options": {
      "A": "Neuromuskuläre Blocker und Antibiotika",
      "B": "Natriumchlorid und Ringerlösung, gefolgt von Glucose",
      "C": "Fentanyl und Midazolam, gefolgt von Ondansetron",
      "D": "Propofol und Sevofluran, gefolgt von Sauerstoff"
    },
    "answer": "A",
    "explanation": "In großen Registern dominieren Muskelrelaxanzien und Betalaktam-Antibiotika, dazu Chlorhexidin und Latex. Nach einem Ereignis werden die Auslöser allergologisch abgeklärt und der Patient erhält einen Allergiepass.",
    "id": 795
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche funktionelle Belastbarkeit erlaubt nach den ESC-Leitlinien einen Verzicht auf weitere kardiale Diagnostik vor einer nicht kardialen Operation mit mittlerem Risiko?",
    "options": {
      "A": "Eine Gehstrecke von 50 Metern auf ebenem Boden mit Pausen",
      "B": "Schlechte Belastbarkeit unter 4 MET bei Hochrisikopatienten, da zusätzliche Tests dann entbehrlich sind",
      "C": "Ein Ruhe-EKG ohne Veränderungen bei Patienten mit unbekannter Belastbarkeit",
      "D": "Gute funktionelle Kapazität mit mindestens 4 MET, etwa zwei Stockwerke Treppensteigen ohne Beschwerden"
    },
    "answer": "D",
    "explanation": "Wer mindestens 4 MET erreicht, etwa zwei Treppenabsätze ohne Beschwerden, benötigt vor Operationen mit niedrigem bis mittlerem Risiko keine weitere Diagnostik. Bei geringerer Kapazität und hohem Risiko wird erweitert untersucht.",
    "id": 796
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient nimmt seit Jahren Bisoprolol wegen Herzinsuffizienz und soll am nächsten Tag operiert werden. Wie wird mit dem Betablocker verfahren?",
    "options": {
      "A": "Der Betablocker wird am Vortag pausiert, um die Narkose besser steuern zu können",
      "B": "Der Betablocker wird durch einen Kalziumkanalblocker der Dihydropyridin-Gruppe ersetzt",
      "C": "Der Betablocker wird perioperativ fortgeführt",
      "D": "Der Betablocker wird am Operationstag verdoppelt, um Herzereignisse zu verhindern"
    },
    "answer": "C",
    "explanation": "Eine bestehende Betablockertherapie wird fortgesetzt. Neu begonnen wird sie nicht kurz vor dem Eingriff, weil eine hochdosierte Neueinstellung am Operationstag das Schlaganfall- und Sterberisiko erhöht.",
    "id": 797
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient soll morgen operiert werden und nimmt Ramipril, Atorvastatin und Metoprolol. Welche Empfehlung zum Operationsmorgen ist üblich?",
    "options": {
      "A": "Atorvastatin einnehmen, die anderen beiden Medikamente werden erst nach der Operation fortgesetzt",
      "B": "Ramipril am Morgen pausieren wegen des Hypotonierisikos",
      "C": "Ramipril verdoppeln, Atorvastatin und Metoprolol pausieren, um Blutdruckspitzen zu verhindern",
      "D": "Die drei Medikamente am Morgen pausieren, damit die Narkose ungestört verläuft"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer und Sartane werden am Operationstag oft ausgelassen, weil sie in Narkose zu schwerer Hypotonie führen. Betablocker und Statine werden fortgeführt, da ihr Absetzen das kardiale Risiko erhöht.",
    "id": 798
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Vor der Extubation soll die neuromuskuläre Blockade überprüft werden. Welcher Wert gilt als ausreichende Erholung?",
    "options": {
      "A": "Ein TOF-Quotient von mindestens 0,4",
      "B": "Ein TOF-Quotient von mindestens 0,9",
      "C": "Eine einzelne sichtbare Zuckung bei Einzelreiz",
      "D": "Ein Schluckreflex bei Absaugen des Rachens"
    },
    "answer": "B",
    "explanation": "Der Train-of-four-Quotient von 0,9 oder höher belegt eine ausreichende Erholung. Klinische Zeichen wie Schlucken oder Kopfheben sind weniger zuverlässig, eine Restblockade erhöht Aspirations- und Atemrisiken.",
    "id": 799
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient hat ein Schädel-Hirn-Trauma, der mittlere arterielle Druck beträgt 85 mmHg, der intrakranielle Druck 25 mmHg. Wie hoch ist der zerebrale Perfusionsdruck und wie ist er einzuordnen?",
    "options": {
      "A": "60 mmHg, an der unteren Grenze des angestrebten Bereichs von 60 bis 70 mmHg",
      "B": "110 mmHg, deutlich zu hoch und mit Gefahr eines Hirnödems bei Nachblutung",
      "C": "85 mmHg, normal, der intrakranielle Druck ist ohne Bedeutung",
      "D": "25 mmHg, stark erniedrigt, die Hirnperfusion ist aufgehoben"
    },
    "answer": "A",
    "explanation": "Der zerebrale Perfusionsdruck ist MAP minus ICP, hier 85 minus 25 gleich 60 mmHg. Der angestrebte Bereich liegt bei 60 bis 70 mmHg, ein ICP von 25 mmHg ist über der Behandlungsschwelle von etwa 22 mmHg.",
    "id": 800
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein beatmeter Patient mit Lungenödem erhält eine Erhöhung des PEEP von 5 auf 15 cmH2O. Danach fällt der Blutdruck deutlich. Was erklärt das?",
    "options": {
      "A": "Ein hoher PEEP führt zur Vasodilatation durch Freisetzung von Histamin im Lungengewebe",
      "B": "Ein hoher PEEP wirkt direkt negativ inotrop über eine Hemmung der Natrium-Kalium-ATPase",
      "C": "Der erhöhte intrathorakale Druck senkt den venösen Rückstrom und damit das Herzzeitvolumen",
      "D": "Ein hoher PEEP steigert den venösen Rückstrom und überlastet damit das rechte Herz akut"
    },
    "answer": "C",
    "explanation": "PEEP erhöht den mittleren intrathorakalen Druck, der Rückstrom zum rechten Herz nimmt ab, und das Schlagvolumen fällt. Das Risiko ist bei Volumenmangel am größten, Volumengabe oder Vasopressoren können helfen.",
    "id": 801
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Unmittelbar nach der Intubation zeigt die Kapnographie keine Kurve mehr, der Patient wird zyanotisch. Welche Ursache ist zuerst auszuschließen?",
    "options": {
      "A": "Ösophageale Fehllage oder Diskonnektion des Tubus",
      "B": "Ein Anstieg der Temperatur mit gesteigerter CO2-Produktion durch Muskelaktivität",
      "C": "Eine milde Hypoventilation, die sich ohne Maßnahme von selbst bessert",
      "D": "Eine Sensordefekt-Anomalie ohne Bedeutung, die sich durch Warten erledigt"
    },
    "answer": "A",
    "explanation": "Das Fehlen einer CO2-Kurve nach Intubation spricht für eine Fehllage, Diskonnektion oder einen Tubusverschluss. Die Kapnographie ist der sicherste Nachweis der Tubuslage, im Zweifel wird erneut laryngoskopiert.",
    "id": 802
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein Patient mit Sepsis soll zusätzlich zu Noradrenalin einen zweiten Vasopressor erhalten, wenn die Noradrenalindosis weiter steigt. Welche Option wird in den Leitlinien genannt?",
    "options": {
      "A": "Dopamin in hoher Dosis als Ersatz für Noradrenalin",
      "B": "Nitroglycerin intravenös zur Verbesserung der Mikrozirkulation und Senkung der Vorlast",
      "C": "Hochdosiertes Adrenalin allein, ohne Noradrenalin weiterzugeben",
      "D": "Vasopressin als Zusatz, gegebenenfalls Hydrocortison bei weiter steigendem Katecholaminbedarf"
    },
    "answer": "D",
    "explanation": "Bei steigendem Noradrenalinbedarf wird Vasopressin ergänzt, und bei anhaltendem Schock kann Hydrocortison erwogen werden. Dopamin ist wegen Arrhythmien unterlegen, Nitroglycerin würde den Blutdruck weiter senken.",
    "id": 803
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Ein 70-jähriger Patient liegt seit drei Tagen beatmet auf der Intensivstation. Welche Maßnahme gehört zum Bündel zur Prävention ventilatorassoziierter Pneumonien?",
    "options": {
      "A": "Flachlagerung des Patienten, um den Atemwegswiderstand zu senken",
      "B": "Oberkörperhochlagerung um 30 bis 45 Grad",
      "C": "Routinemäßiger Wechsel des Beatmungsschlauchs täglich, um Keime zu entfernen",
      "D": "Prophylaktische Gabe von Breitspektrumantibiotika ab dem dritten Beatmungstag"
    },
    "answer": "B",
    "explanation": "Zum Bündel gehören Oberkörperhochlagerung, Cuffdruckkontrolle, Mundpflege, tägliche Sedierungspause und Weaning-Prüfung. Routinemäßige Schlauchwechsel und prophylaktische Antibiotika erhöhen eher Risiken.",
    "id": 804
  },
  {
    "domain": "anaesthesie_intensiv",
    "question": "Welche Aussage zur Therapiezieländerung auf der Intensivstation ist richtig?",
    "options": {
      "A": "Eine Therapiebegrenzung ist vertretbar, wenn die Indikation fehlt oder der Patient ablehnt",
      "B": "Eine Therapiebegrenzung ist erst nach gerichtlicher Anordnung möglich, auch bei vorliegender Patientenverfügung",
      "C": "Eine Therapiebegrenzung ist ohne Dokumentation möglich, wenn die Ärzte einverstanden sind",
      "D": "Eine Therapiebegrenzung ist rechtlich verboten, weil Leben um jeden Preis erhalten werden muss"
    },
    "answer": "A",
    "explanation": "Der Verzicht auf nicht indizierte oder abgelehnte Maßnahmen ist ethisch und rechtlich zulässig. Entscheidungen, Gespräche und Begründung werden dokumentiert, im Konfliktfall helfen Ethikberatung und gegebenenfalls Betreuungsgericht.",
    "id": 805
  },
  {
    "domain": "neurologie",
    "question": "Ein 68-jähriger Patient mit akutem Mediainfarkt (NIHSS 12, Symptombeginn vor 2 Stunden) hat einen Blutdruck von 195/110 mmHg. Eine Lyse ist geplant. Welcher Schritt ist vor der Gabe erforderlich?",
    "options": {
      "A": "Verzicht auf die Lyse bei jedem Wert über 160/100 mmHg",
      "B": "Blutdrucksenkung auf unter 140/90 mmHg über mehrere Stunden",
      "C": "Blutdrucksenkung auf Werte unter 185/110 mmHg, dann Beginn der Lyse",
      "D": "Lyse ohne vorherige Blutdrucksenkung, da das Zeitfenster knapp ist und der Wert tolerabel erscheint"
    },
    "answer": "C",
    "explanation": "Vor der systemischen Thrombolyse wird der Blutdruck auf unter 185/110 mmHg gesenkt. Höhere Werte erhöhen das Blutungsrisiko, eine Normalisierung über Stunden würde die Therapie unnötig verzögern.",
    "id": 806
  },
  {
    "domain": "neurologie",
    "question": "Nach erfolgreicher systemischer Thrombolyse soll der Blutdruck des Patienten kontrolliert werden. Welcher Zielwert gilt in den ersten 24 Stunden?",
    "options": {
      "A": "Unter 180/105 mmHg",
      "B": "Unter 140/90 mmHg",
      "C": "Unter 220/120 mmHg",
      "D": "Unter 120/80 mmHg"
    },
    "answer": "A",
    "explanation": "Nach der Lyse wird der Blutdruck auf unter 180/105 mmHg gehalten, um Einblutungen vorzubeugen. Eine zu aggressive Senkung kann die Perfusion der Penumbra verschlechtern.",
    "id": 807
  },
  {
    "domain": "neurologie",
    "question": "Bis zu welchem Zeitpunkt nach Symptombeginn ist die intravenöse Thrombolyse beim ischämischen Schlaganfall im Standardfall zugelassen?",
    "options": {
      "A": "Bis 2 Stunden nach Symptombeginn",
      "B": "Bis 12 Stunden nach Symptombeginn",
      "C": "Bis 6 Stunden nach Symptombeginn",
      "D": "Bis 4,5 Stunden nach Symptombeginn"
    },
    "answer": "D",
    "explanation": "Das Standardzeitfenster der systemischen Lyse beträgt 4,5 Stunden. Darüber hinaus sind Entscheidungen auf Basis bildgebender Mismatch-Kriterien möglich, aber kein Standard.",
    "id": 808
  },
  {
    "domain": "neurologie",
    "question": "Eine 59-jährige Frau wird mit Halbseitenlähmung im Schlaf bemerkt, Symptombeginn unbekannt. Die MRT zeigt eine Diffusionsstörung ohne FLAIR-Korrelat. Welche Option ist leitliniengerecht?",
    "options": {
      "A": "Eine Lyse ist ausgeschlossen, da der Beginn unbekannt ist.",
      "B": "Eine Lyse ist nach 12 Stunden Beobachtung erlaubt.",
      "C": "Eine Lyse ist ausgeschlossen, solange keine Bildgebung des Gefäßstatus mit Angiographie des Aortenbogens vorliegt.",
      "D": "Eine systemische Lyse ist bei diesem DWI-FLAIR-Mismatch nach den Kriterien der WAKE-UP-Studie möglich."
    },
    "answer": "D",
    "explanation": "Beim Wake-up-Stroke erlaubt ein DWI-FLAIR-Mismatch die Annahme eines frühen Zeitpunkts, sodass eine Lyse erwogen werden kann. Ein unbekannter Beginn allein schließt sie nicht aus.",
    "id": 809
  },
  {
    "domain": "neurologie",
    "question": "Ein Patient mit Verschluss der A. cerebri media (M1) trifft 3 Stunden nach Symptombeginn ein und wird lysiert. Wie verfährt man mit der mechanischen Thrombektomie?",
    "options": {
      "A": "Die Thrombektomie wird nach 24 Stunden Lysewirkung erwogen.",
      "B": "Die Thrombektomie ist nach einer Lyse nicht mehr erlaubt.",
      "C": "Die Thrombektomie erfolgt zusätzlich zur Lyse, ohne auf den Lyseerfolg zu warten.",
      "D": "Die Thrombektomie wird bei Nachweis eines Rezidivinfarkts nach der Lyse in Betracht gezogen."
    },
    "answer": "C",
    "explanation": "Bei großem Gefäßverschluss gehören Lyse und Thrombektomie zusammen, die Thrombektomie darf nicht auf den Lyseeffekt warten. Das Gefäß wird so rasch wie möglich eröffnet.",
    "id": 810
  },
  {
    "domain": "neurologie",
    "question": "Ein 70-jähriger Patient hat einen M1-Verschluss, der Symptombeginn liegt 14 Stunden zurück. Die Perfusionsbildgebung zeigt ein kleines Infarktkernvolumen mit großem Mismatch. Welche Entscheidung ist zu treffen?",
    "options": {
      "A": "Die Thrombektomie ist nach 6 Stunden kontraindiziert.",
      "B": "Die Thrombektomie wird durch eine späte Lyse ersetzt, wenn das Zeitfenster überschritten ist.",
      "C": "Die Thrombektomie erfolgt nach einer erneuten Bildgebung in 72 Stunden.",
      "D": "Eine Thrombektomie ist im erweiterten Zeitfenster bis 24 Stunden bei Mismatch möglich."
    },
    "answer": "D",
    "explanation": "DAWN und DEFUSE 3 zeigten einen Nutzen der Thrombektomie bei ausgewähltem Mismatch bis 24 Stunden. Eine starre Grenze von 6 Stunden besteht nicht mehr, die Lyse ist außerhalb von 4,5 Stunden kein Ersatz.",
    "id": 811
  },
  {
    "domain": "neurologie",
    "question": "Ein Patient unter Phenprocoumon hat einen INR von 2,1 und einen akuten Hemisphärenschlaganfall. Was gilt für die systemische Lyse?",
    "options": {
      "A": "Die Lyse ist nach Gabe von Vitamin K erlaubt.",
      "B": "Die Lyse ist bei einem INR über 1,7 kontraindiziert.",
      "C": "Die Lyse ist ab einem INR über 3,0 kontraindiziert.",
      "D": "Die Lyse ist bei einem INR bis 3,0 erlaubt, wenn der NIHSS über 8 liegt."
    },
    "answer": "B",
    "explanation": "Ein INR über 1,7 unter Vitamin-K-Antagonisten ist eine Kontraindikation für die Lyse wegen des Blutungsrisikos. Vitamin K korrigiert die Gerinnung nicht rasch genug für das Zeitfenster.",
    "id": 812
  },
  {
    "domain": "neurologie",
    "question": "Ein 62-jähriger Mann hat einen leichten Schlaganfall (NIHSS 2). Welche medikamentöse Strategie ist in der Akutphase empfohlen, sofern keine Kontraindikation besteht?",
    "options": {
      "A": "Acetylsalicylsäure und Prasugrel für 12 Monate",
      "B": "Duale Plättchenhemmung mit Acetylsalicylsäure und Clopidogrel für 21 Tage, dann Monotherapie",
      "C": "Therapeutische Heparinisierung für 21 Tage",
      "D": "Clopidogrel als Monotherapie in doppelter Aufsättigungsdosis für 6 Wochen, danach zusätzlich ASS"
    },
    "answer": "B",
    "explanation": "Bei leichtem Schlaganfall oder Hochrisiko-TIA ist die duale Plättchenhemmung mit ASS und Clopidogrel für 21 Tage belegt (CHANCE, POINT). Längere Dauer erhöht das Blutungsrisiko ohne Zusatznutzen.",
    "id": 813
  },
  {
    "domain": "neurologie",
    "question": "Welche Sekundärprophylaxe ist nach einem kardioembolischen Schlaganfall bei nichtvalvulärem Vorhofflimmern in der Regel bevorzugt?",
    "options": {
      "A": "Ein Vitamin-K-Antagonist mit INR-Ziel 1,5",
      "B": "Acetylsalicylsäure in hoher Dosis",
      "C": "Eine Kombination von ASS und Clopidogrel auf Dauer",
      "D": "Ein direktes orales Antikoagulans"
    },
    "answer": "D",
    "explanation": "Bei nichtvalvulärem Vorhofflimmern sind DOAK gegenüber Vitamin-K-Antagonisten bevorzugt, vor allem wegen geringeren Hirnblutungsrisikos. Plättchenhemmer schützen deutlich schlechter vor kardiogenen Embolien.",
    "id": 814
  },
  {
    "domain": "neurologie",
    "question": "Eine 76-jährige Patientin hat einen mittelschweren Infarkt mit Vorhofflimmern. Wann kann nach den Ergebnissen von ELAN die orale Antikoagulation begonnen werden?",
    "options": {
      "A": "Nach 4 Wochen, um das Risiko von Einblutungen in den Infarktbereich zu vermeiden",
      "B": "Am Tag 14, unabhängig von der Infarktgröße",
      "C": "Erst nach Abschluss der Rehabilitation",
      "D": "Früh, bei leichtem bis mittelschwerem Infarkt innerhalb von 48 Stunden"
    },
    "answer": "D",
    "explanation": "ELAN zeigte, dass ein früher Beginn der DOAK nach leichtem bis mittelschwerem Infarkt innerhalb von 48 Stunden sicher ist. Bei schweren Infarkten wird später, etwa am Tag 6 bis 7, begonnen.",
    "id": 815
  },
  {
    "domain": "neurologie",
    "question": "Ein Patient hatte eine Amaurosis fugax und eine 80-prozentige symptomatische Stenose der A. carotis interna nach NASCET. Was ist das empfohlene Vorgehen?",
    "options": {
      "A": "Konservative Behandlung für 6 Monate mit regelmäßigen Duplexkontrollen der Stenose",
      "B": "Antikoagulation mit Heparin ohne Revaskularisation",
      "C": "Revaskularisation, möglichst innerhalb von 2 Wochen nach dem Ereignis",
      "D": "Revaskularisation nach 3 Monaten"
    },
    "answer": "C",
    "explanation": "Bei symptomatischer Stenose von 70 bis 99 Prozent profitiert der Patient von früher Revaskularisation, möglichst innerhalb von 2 Wochen. Späteres Vorgehen verschenkt die Zeit mit dem höchsten Rezidivrisiko.",
    "id": 816
  },
  {
    "domain": "neurologie",
    "question": "Eine Patientin mit schlagartigem Vernichtungskopfschmerz seit 9 Stunden hat ein unauffälliges Schädel-CT. Welcher nächste Schritt ist angezeigt?",
    "options": {
      "A": "Entlassung mit Schmerzmittel und ambulanter Kontrolle",
      "B": "Lumbalpunktion zum Nachweis von Xanthochromie",
      "C": "Wiederholung des CT nach 3 Wochen",
      "D": "Gabe von Heparin zur Prophylaxe einer Sinusvenenthrombose"
    },
    "answer": "B",
    "explanation": "Ein negatives CT schließt eine Subarachnoidalblutung nach 6 Stunden nicht sicher aus, daher folgt die Lumbalpunktion mit Xanthochromie-Nachweis. Heparin ohne Diagnose wäre gefährlich.",
    "id": 817
  },
  {
    "domain": "neurologie",
    "question": "Welche Substanz wird bei aneurysmatischer Subarachnoidalblutung zur Reduktion der verzögerten zerebralen Ischämie eingesetzt?",
    "options": {
      "A": "Nifedipin sublingual, 10 mg einmalig bei Aufnahme",
      "B": "Tranexamsäure 1 g alle 8 Stunden über 14 Tage",
      "C": "Nimodipin oral, 60 mg alle 4 Stunden über 21 Tage",
      "D": "Dexamethason 8 mg intravenös über 7 Tage"
    },
    "answer": "C",
    "explanation": "Nimodipin senkt das Risiko ischämischer Folgeschäden bei Subarachnoidalblutung und wird für 21 Tage gegeben. Dexamethason und Tranexamsäure haben diese Indikation nicht.",
    "id": 818
  },
  {
    "domain": "neurologie",
    "question": "Bei einer Subarachnoidalblutung durch ein Aneurysma der A. communicans anterior wird die Versorgung geplant. Welche Strategie gilt?",
    "options": {
      "A": "Die Versorgung erfolgt möglichst früh, bei geeigneter Anatomie bevorzugt endovaskulär durch Coiling.",
      "B": "Die Versorgung wird bis zum Abklingen des Vasospasmus für 3 Wochen verschoben.",
      "C": "Die Versorgung erfolgt offen-chirurgisch durch Clipping, endovaskuläre Verfahren sind ungeeignet.",
      "D": "Die Versorgung entfällt, wenn der Patient wach ist."
    },
    "answer": "A",
    "explanation": "Das Rezidivblutungsrisiko ist in den ersten Stunden und Tagen am höchsten, daher wird früh versorgt. Bei geeigneter Anatomie ist Coiling nach ISAT dem Clipping überlegen.",
    "id": 819
  },
  {
    "domain": "neurologie",
    "question": "Eine 28-jährige Frau hat eine Sinusvenenthrombose mit kleiner hämorrhagischer Infarzierung. Wie wird behandelt?",
    "options": {
      "A": "Abwartend ohne Antikoagulation, um die Blutung nicht zu verstärken",
      "B": "Mit Thrombozytenaggregationshemmern bis zur Resorption der Blutung",
      "C": "Mit Lyse über den Sinus transversus als Standard",
      "D": "Mit therapeutischer Antikoagulation, auch bei bestehender Einblutung"
    },
    "answer": "D",
    "explanation": "Die Sinusvenenthrombose wird antikoaguliert, kleine Einblutungen sind keine Kontraindikation. Die Antikoagulation verhindert die Thrombusprogression.",
    "id": 820
  },
  {
    "domain": "neurologie",
    "question": "Ein 35-jähriger Mann hat einen generalisierten tonisch-klonischen Anfall seit 8 Minuten. Venöser Zugang liegt. Welche Therapie ist initial angezeigt?",
    "options": {
      "A": "Levetiracetam 60 mg/kg als Bolus",
      "B": "Phenytoin 20 mg/kg als Schnellinfusion über zehn Minuten",
      "C": "Lorazepam 0,1 mg/kg i.v., maximal 4 mg pro Dosis",
      "D": "Propofol-Narkose mit Intubation"
    },
    "answer": "C",
    "explanation": "Initial werden Benzodiazepine gegeben, intravenös bevorzugt Lorazepam 4 mg. Antikonvulsiva der zweiten Linie folgen, wenn der Anfall anhält.",
    "id": 821
  },
  {
    "domain": "neurologie",
    "question": "Ein Patient im Status epilepticus hat keinen venösen Zugang, wiegt 80 kg. Welche Initialtherapie ist möglich?",
    "options": {
      "A": "Midazolam 10 mg intramuskulär",
      "B": "Diazepam 1 mg rektal",
      "C": "Phenobarbital 5 mg oral",
      "D": "Valproat 10 mg intranasal"
    },
    "answer": "A",
    "explanation": "Bei fehlendem Zugang ist intramuskuläres Midazolam 10 mg bei Erwachsenen über 40 kg gleichwertig zu intravenösem Lorazepam. Orale Gaben sind im Status nicht wirksam steuerbar.",
    "id": 822
  },
  {
    "domain": "neurologie",
    "question": "Nach Gabe von Lorazepam krampft ein Erwachsener nach 10 Minuten weiter. Welche Aussage zur zweiten Linie gilt nach der ESETT-Studie?",
    "options": {
      "A": "Fosphenytoin ist Levetiracetam und Valproat in der Anfallskontrolle klar überlegen.",
      "B": "Levetiracetam, Valproat und Fosphenytoin sind in der Wirksamkeit vergleichbar.",
      "C": "Levetiracetam wirkt nach etwa 4 Stunden.",
      "D": "Valproat ist bei Erwachsenen kontraindiziert."
    },
    "answer": "B",
    "explanation": "ESETT fand keinen Unterschied der Anfallskontrolle zwischen Levetiracetam, Fosphenytoin und Valproat. Die Wahl richtet sich nach Begleiterkrankungen und Nebenwirkungsprofil.",
    "id": 823
  },
  {
    "domain": "neurologie",
    "question": "Ein Status epilepticus ist trotz Benzodiazepin und einem Antikonvulsivum der zweiten Linie nicht beendet. Welches Vorgehen entspricht dem refraktären Status?",
    "options": {
      "A": "Narkoseeinleitung auf der Intensivstation mit EEG-Monitoring",
      "B": "Wiederholung von Lorazepam über 24 Stunden auf der Normalstation",
      "C": "Verlegung nach Hause mit Notfallmedikation",
      "D": "Beobachtung ohne weitere Therapie bis zum Spontanende"
    },
    "answer": "A",
    "explanation": "Der refraktäre Status erfordert Narkotika wie Propofol oder Midazolam unter EEG-Kontrolle auf der Intensivstation. Wiederholte Benzodiazepine auf Normalstation sind nicht ausreichend.",
    "id": 824
  },
  {
    "domain": "neurologie",
    "question": "Eine 26-jährige Patientin mit Kinderwunsch hat eine generalisierte Epilepsie und wird derzeit mit Valproat behandelt. Was ist zu empfehlen?",
    "options": {
      "A": "Eine Umstellung auf Lamotrigin oder Levetiracetam vor der Schwangerschaft, dazu Folsäure",
      "B": "Eine Umstellung auf Phenobarbital wegen niedriger Teratogenität",
      "C": "Eine Fortführung der Valproat-Therapie in unveränderter Dosis während der gesamten Schwangerschaft mit Folsäure",
      "D": "Ein Absetzen der antikonvulsiven Therapie ohne Ersatz"
    },
    "answer": "A",
    "explanation": "Valproat ist stark teratogen und schädigt die neurokognitive Entwicklung. Lamotrigin und Levetiracetam haben das günstigere Risikoprofil, Absetzen ohne Ersatz gefährdet Mutter und Kind durch Anfälle.",
    "id": 825
  },
  {
    "domain": "neurologie",
    "question": "Ein 8-jähriges Kind hat tägliche Absencen mit 3-Hz-Spike-Wave im EEG. Welche Substanz ist Mittel der ersten Wahl?",
    "options": {
      "A": "Carbamazepin",
      "B": "Gabapentin",
      "C": "Ethosuximid",
      "D": "Phenytoin"
    },
    "answer": "C",
    "explanation": "Ethosuximid ist bei reiner Absence-Epilepsie des Kindesalters Mittel der ersten Wahl. Carbamazepin und Phenytoin können Absencen verschlechtern.",
    "id": 826
  },
  {
    "domain": "neurologie",
    "question": "Eine 64-jährige Patientin hat einschießende Gesichtsschmerzattacken, ausgelöst durch Kauen. Das MRT ist unauffällig. Welche Therapie ist die Erstlinie?",
    "options": {
      "A": "Sumatriptan 6 mg subkutan",
      "B": "Carbamazepin in langsam steigender Dosis",
      "C": "Ibuprofen 800 mg dreimal täglich über mehrere Wochen",
      "D": "Prednisolon 100 mg täglich"
    },
    "answer": "B",
    "explanation": "Bei klassischer Trigeminusneuralgie ist Carbamazepin (oder Oxcarbazepin) Erstlinie. Analgetika wie NSAR und Triptane wirken nicht ausreichend.",
    "id": 827
  },
  {
    "domain": "neurologie",
    "question": "Ein 35-jähriger Patient entwickelt 2 Wochen nach einem Magen-Darm-Infekt eine aufsteigende Lähmung. Der Liquor zeigt Eiweißerhöhung bei normaler Zellzahl. Welche Therapie ist indiziert?",
    "options": {
      "A": "Pyridostigmin als Dauergabe",
      "B": "Hochdosiertes Prednisolon über 5 Tage als Stoßtherapie",
      "C": "Azathioprin als Dauertherapie",
      "D": "Intravenöse Immunglobuline oder Plasmapherese"
    },
    "answer": "D",
    "explanation": "Beim Guillain-Barré-Syndrom sind IVIG und Plasmapherese gleichwertig wirksam, Kortikosteroide helfen nicht. Typisch ist die zytoalbuminäre Dissoziation im Liquor.",
    "id": 828
  },
  {
    "domain": "neurologie",
    "question": "Bei einem Patienten mit Guillain-Barré-Syndrom sinkt die Vitalkapazität auf 18 ml/kg. Wie ist das zu bewerten?",
    "options": {
      "A": "Das erfordert lediglich eine ambulante Kontrolle der Atemfunktion in zwei Wochen ohne stationäre Überwachung.",
      "B": "Das ist ein Warnzeichen für drohendes Atemversagen, Verlegung auf die Intensivstation ist angezeigt.",
      "C": "Das spricht für eine Besserung und erlaubt Entlassung.",
      "D": "Das ist ein Normalbefund ohne Konsequenz."
    },
    "answer": "B",
    "explanation": "Eine Vitalkapazität unter 20 ml/kg gilt zusammen mit weiteren Kriterien als Warnzeichen für Atemversagen. Intensivüberwachung und gegebenenfalls Beatmung sind nötig.",
    "id": 829
  },
  {
    "domain": "neurologie",
    "question": "Eine 45-jährige Frau hat eine belastungsabhängige Ptosis und Doppelbilder, AChR-Antikörper sind positiv. CT zeigt ein Thymom. Welche Maßnahme gehört zur Therapie?",
    "options": {
      "A": "Thymektomie",
      "B": "Tägliche Gabe von Magnesium",
      "C": "Beobachtung ohne Intervention",
      "D": "Strahlentherapie des Mediastinums als Ersttherapie"
    },
    "answer": "A",
    "explanation": "Bei Thymom ist die Thymektomie angezeigt, auch zur Tumorentfernung. Magnesium kann eine Myasthenie verschlechtern.",
    "id": 830
  },
  {
    "domain": "neurologie",
    "question": "Ein Patient mit Myasthenia gravis erhält wegen einer Pneumonie eine Antibiotikatherapie. Welche Wirkstoffklasse sollte wegen Verschlechterungsgefahr gemieden werden?",
    "options": {
      "A": "Fluorchinolone",
      "B": "Makrolide in niedriger Dosis",
      "C": "Penicilline",
      "D": "Cephalosporine der dritten Generation"
    },
    "answer": "A",
    "explanation": "Fluorchinolone und Aminoglykoside können eine Myasthenie verschlechtern. Penicilline und Cephalosporine gelten als gut verträglich.",
    "id": 831
  },
  {
    "domain": "neurologie",
    "question": "Eine 30-jährige Patientin hat einen MS-Schub mit Sehnervenentzündung. Welche Schubtherapie ist Standard?",
    "options": {
      "A": "Methylprednisolon 1000 mg intravenös täglich über 3 bis 5 Tage",
      "B": "Dexamethason 2 mg intramuskulär einmalig",
      "C": "Prednisolon 10 mg oral über 4 Wochen mit anschließendem langsamem Ausschleichen",
      "D": "Interferon beta 250 Mikrogramm einmalig"
    },
    "answer": "A",
    "explanation": "Der MS-Schub wird mit hochdosiertem Methylprednisolon 1000 mg über 3 bis 5 Tage behandelt. Niedrige orale Dosen sind nicht wirksam genug, Interferon ist eine Dauertherapie.",
    "id": 832
  },
  {
    "domain": "neurologie",
    "question": "Welche Voraussetzung nennen die McDonald-Kriterien für die Diagnose einer multiplen Sklerose?",
    "options": {
      "A": "Nachweis von Dissemination im Raum und in der Zeit",
      "B": "Nachweis von Antikörpern gegen Acetylcholinrezeptoren",
      "C": "Nachweis von oligoklonalen Banden im Blut",
      "D": "Nachweis einer Atrophie des Rückenmarks ohne Läsionen"
    },
    "answer": "A",
    "explanation": "Die McDonald-Kriterien verlangen Dissemination im Raum und in der Zeit, klinisch oder durch MRT. Oligoklonale Banden stützen sie im Liquor, nicht im Blut.",
    "id": 833
  },
  {
    "domain": "neurologie",
    "question": "Welche Untersuchung ist vor und unter Natalizumab zur Risikoeinschätzung der progressiven multifokalen Leukenzephalopathie wichtig?",
    "options": {
      "A": "Das EEG in Ruhe",
      "B": "Der JC-Virus-Antikörperstatus",
      "C": "Die Bestimmung der Schilddrüsenwerte",
      "D": "Der HLA-B27-Status"
    },
    "answer": "B",
    "explanation": "Das JC-Virus löst die PML aus, der Antikörperindex ermöglicht die Risikostratifizierung. Die anderen Untersuchungen haben dafür keine Bedeutung.",
    "id": 834
  },
  {
    "domain": "neurologie",
    "question": "Ein 52-jähriger Mann kommt mit Fieber, Nackensteifigkeit und Vigilanzminderung in die Notaufnahme, das Kind der Familie war an Meningitis erkrankt. Welche Maßnahme ist zeitkritisch?",
    "options": {
      "A": "Dexamethason nach 24 Stunden bei fehlender Besserung",
      "B": "Dexamethason vor oder mit der ersten Antibiotikagabe, Antibiotika innerhalb einer Stunde",
      "C": "Abwarten und Beobachtung bis zum Ergebnis des CT",
      "D": "Antibiotikagabe nach Vorliegen der Liquorkultur und der Ergebnisse des Schädel-CT bei allen Patienten"
    },
    "answer": "B",
    "explanation": "Bei bakterieller Meningitis sollen Antibiotika rasch gegeben werden, Dexamethason senkt die Mortalität und Folgeschäden. Das Warten auf Kultur oder CT verzögert die Therapie.",
    "id": 835
  },
  {
    "domain": "neurologie",
    "question": "Eine 40-jährige Patientin hat Fieber, Wesensänderung und fokale Krampfanfälle, das MRT zeigt Temporallappenläsionen. Welche Therapie wird sofort empfohlen?",
    "options": {
      "A": "Ceftriaxon als Monotherapie",
      "B": "Abwarten des PCR-Ergebnisses ohne Therapie",
      "C": "Aciclovir 10 mg/kg intravenös alle 8 Stunden",
      "D": "Prednisolon 100 mg täglich"
    },
    "answer": "C",
    "explanation": "Bei Verdacht auf Herpes-simplex-Enzephalitis beginnt Aciclovir unverzüglich, auch vor dem Ergebnis der Liquor-PCR. Jede Verzögerung verschlechtert die Prognose.",
    "id": 836
  },
  {
    "domain": "neurologie",
    "question": "Ein Parkinson-Patient hat unter Levodopa ein ausgeprägtes Wearing-off. Welche Option ist sinnvoll?",
    "options": {
      "A": "Gabe von Metoclopramid gegen Übelkeit",
      "B": "Gabe von Haloperidol bei motorischer Unruhe und begleitenden Halluzinationen",
      "C": "Ergänzung durch einen COMT-Hemmer oder einen MAO-B-Hemmer",
      "D": "Absetzen der Levodopa-Therapie"
    },
    "answer": "C",
    "explanation": "COMT- und MAO-B-Hemmer verlängern die Wirkdauer von Levodopa und mildern Wearing-off. Haloperidol und Metoclopramid blockieren Dopaminrezeptoren und verschlechtern die Symptomatik.",
    "id": 837
  },
  {
    "domain": "neurologie",
    "question": "Ein Parkinson-Patient hat Übelkeit und Erbrechen. Welches Antiemetikum ist zu vermeiden?",
    "options": {
      "A": "Cyclizin",
      "B": "Metoclopramid",
      "C": "Domperidon",
      "D": "Ondansetron"
    },
    "answer": "B",
    "explanation": "Metoclopramid passiert die Blut-Hirn-Schranke und blockiert zentrale Dopaminrezeptoren. Domperidon wirkt peripher und ist bei Parkinson besser geeignet.",
    "id": 838
  },
  {
    "domain": "neurologie",
    "question": "Eine 32-jährige Patientin hat eine Migräneattacke ohne Aura, die Schmerzen sind mittelschwer. Welche Therapie ist zuerst sinnvoll?",
    "options": {
      "A": "Ein NSAR in ausreichender Dosis, bei Bedarf ein Triptan",
      "B": "Ein CGRP-Antikörper als Akutinjektion",
      "C": "Ein Betablocker als Einzeldosis",
      "D": "Ein Opioid in niedriger Dosis, bei Bedarf wiederholt über den Tag"
    },
    "answer": "A",
    "explanation": "Bei mittelschwerer Migräneattacke sind NSAR und Triptane Erstlinie. Opioide sind ungeeignet, CGRP-Antikörper dienen der Prophylaxe.",
    "id": 839
  },
  {
    "domain": "neurologie",
    "question": "Ein 38-jähriger Mann hat periorbitale Schmerzattacken von 45 Minuten, Rötung des Auges und Tränenfluss. Welche Akuttherapie ist wirksam?",
    "options": {
      "A": "Ibuprofen 400 mg und Kaffee",
      "B": "Prednisolon 20 mg als Dauertherapie",
      "C": "Paracetamol 1000 mg oral und Ruhe im abgedunkelten Raum, dazu ein coffeinhaltiges Getränk zur Gefäßverengung",
      "D": "100 Prozent Sauerstoff über eine Maske mit 12 bis 15 l/min und Sumatriptan 6 mg subkutan"
    },
    "answer": "D",
    "explanation": "Beim Clusterkopfschmerz wirken hochdosierter Sauerstoff und subkutanes Sumatriptan innerhalb von Minuten. Einfache Analgetika wirken zu langsam.",
    "id": 840
  },
  {
    "domain": "neurologie",
    "question": "Ein alkoholkranker Patient ist verwirrt und hat Okulomotorikstörungen und Ataxie. Was ist vor der Glukosegabe erforderlich?",
    "options": {
      "A": "Magnesium oral",
      "B": "Folsäure intramuskulär",
      "C": "Thiamin intravenös",
      "D": "Vitamin B12 oral"
    },
    "answer": "C",
    "explanation": "Bei Verdacht auf Wernicke-Enzephalopathie wird Thiamin vor oder mit der Glukose gegeben, weil Glukose den Thiaminbedarf erhöht und eine Verschlechterung auslösen kann.",
    "id": 841
  },
  {
    "domain": "neurologie",
    "question": "Welche Anforderung gilt für die Feststellung des irreversiblen Hirnfunktionsausfalls nach der Richtlinie der Bundesärztekammer?",
    "options": {
      "A": "Das Transplantationsteam führt die Untersuchung durch.",
      "B": "Die Feststellung erfolgt nach 12 Stunden durch den behandelnden Hausarzt am Krankenbett der Station",
      "C": "Ein Arzt der Intensivstation stellt den Befund selbst fest.",
      "D": "Zwei qualifizierte Ärzte untersuchen unabhängig, einer davon ist Facharzt für Neurologie oder Neurochirurgie."
    },
    "answer": "D",
    "explanation": "Die Richtlinie verlangt zwei qualifizierte Untersucher, die unabhängig vom Transplantationsteam sind und über besondere Erfahrung verfügen. Mindestens einer muss Neurologe oder Neurochirurg sein.",
    "id": 842
  },
  {
    "domain": "neurologie",
    "question": "Ein 45-jähriger Mann hat akut Rückenschmerzen, beidseitige Beinschwäche, Reithosenanästhesie und Blasenentleerungsstörung. Welches Vorgehen ist erforderlich?",
    "options": {
      "A": "Physiotherapie, Wärmeanwendung und Wiedervorstellung in 2 Wochen bei persistierenden Beschwerden",
      "B": "Epidurale Infiltration ohne weitere Diagnostik",
      "C": "Notfall-MRT und bei Kompression eine Dekompression innerhalb von 24 Stunden",
      "D": "Opioidtherapie mit ambulanter Kontrolle"
    },
    "answer": "C",
    "explanation": "Das Cauda-equina-Syndrom ist ein Notfall, die operative Dekompression soll rasch erfolgen. Verzögerung gefährdet Blasen-, Mastdarm- und Sexualfunktion.",
    "id": 843
  },
  {
    "domain": "neurologie",
    "question": "Ein 74-jähriger Patient hat eine kleinschrittige Gangstörung, kognitiven Abbau und Harninkontinenz, das CT zeigt erweiterte Ventrikel. Welche Maßnahme klärt die Therapieaussicht?",
    "options": {
      "A": "Eine antidepressive Therapie über 8 Wochen mit Kontrolle der Kognition ohne weitere Diagnostik",
      "B": "Ein Liquorablassversuch mit Gangprüfung vor und nach der Punktion",
      "C": "Eine Strahlentherapie des Kopfes",
      "D": "Eine Gabe von Levodopa über 6 Monate"
    },
    "answer": "B",
    "explanation": "Die Trias aus Gangstörung, Demenz und Inkontinenz weist auf Normaldruckhydrozephalus hin. Ein positiver Liquorablassversuch spricht für ein Ansprechen auf die Shuntanlage.",
    "id": 844
  },
  {
    "domain": "neurologie",
    "question": "Ein 60-jähriger Mann hat progrediente Muskelschwäche mit Faszikulationen, Spastik und Schluckstörung, EMG zeigt akute und chronische Denervation. Welche Aussage zur Therapie trifft zu?",
    "options": {
      "A": "Plasmapherese ist die Standardtherapie.",
      "B": "Hochdosiertes Kortison heilt die Erkrankung in den meisten Fällen oder bremst das Fortschreiten",
      "C": "Eine Thymektomie führt zur Remission.",
      "D": "Riluzol verlängert das Überleben moderat, im Mittelpunkt stehen symptomatische und palliative Maßnahmen."
    },
    "answer": "D",
    "explanation": "Bei amyotropher Lateralsklerose ist Riluzol die einzige zugelassene krankheitsmodifizierende Therapie mit moderatem Effekt. Kortison, Plasmapherese und Thymektomie sind unwirksam.",
    "id": 845
  },
  {
    "domain": "psychiatrie",
    "question": "Eine 35-jährige Patientin äußert in der Notaufnahme Suizidgedanken. Welches Vorgehen im Gespräch ist richtig?",
    "options": {
      "A": "Das Thema vermeiden, um die Gedanken nicht zu verstärken",
      "B": "Die Patientin beruhigen und nach Hause schicken, sobald sie zusagt, Hilfe in Anspruch zu nehmen",
      "C": "Direkt nach Suizidgedanken, Plan und Mitteln fragen, das erhöht das Risiko nicht",
      "D": "Zunächst die Angehörigen befragen und die Patientin erst später ansprechen"
    },
    "answer": "C",
    "explanation": "Direktes Fragen erhöht das Suizidrisiko nicht und erlaubt eine Einschätzung von Konkretheit, Plan, Zugang zu Mitteln und Schutzfaktoren.",
    "id": 846
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Befund erhöht bei einem suizidalen Patienten die Akutgefahr am deutlichsten?",
    "options": {
      "A": "Wiederkehrende vage Gedanken ohne Absicht",
      "B": "Konkreter Plan, Zugang zu einem tödlichen Mittel und früherer Suizidversuch",
      "C": "Berichte über Niedergeschlagenheit bei erhaltener Zukunftsperspektive und stabiler Alltagsstruktur",
      "D": "Ein stabiler Arbeitsplatz bei familiärer Belastung"
    },
    "answer": "B",
    "explanation": "Plan, Mittel, Vorversuch und Impulsivität sind bedeutsame Risikofaktoren. Die Einschätzung muss strukturiert erfolgen, etwa mit einer Skala.",
    "id": 847
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient ist wegen akuter Selbstgefährdung nicht bereit, in der Klinik zu bleiben. Wer entscheidet nach dem Betreuungs- oder Psychisch-Kranken-Recht über eine Unterbringung?",
    "options": {
      "A": "Der behandelnde Arzt entscheidet nach eigener Einschätzung ohne weitere Prüfung",
      "B": "Die Krankenkasse entscheidet nach Aktenlage",
      "C": "Die Angehörigen entscheiden durch Mehrheitsbeschluss",
      "D": "Das Gericht, auf der Grundlage eines ärztlichen Zeugnisses"
    },
    "answer": "D",
    "explanation": "Freiheitsentziehung steht unter Richtervorbehalt. In dringenden Fällen kann zunächst eine vorläufige Unterbringung erfolgen, die gerichtlich bestätigt werden muss.",
    "id": 848
  },
  {
    "domain": "psychiatrie",
    "question": "Unter welchen Voraussetzungen darf nach den Regeln des Betreuungsrechts eine ärztliche Zwangsmaßnahme erfolgen?",
    "options": {
      "A": "Wenn Angehörige zustimmen, auch ohne gerichtliche Prüfung",
      "B": "Bei fehlender Einwilligungsfähigkeit, erfolglosem Überzeugungsversuch und gerichtlicher Genehmigung",
      "C": "Wenn der Patient lautstark widerspricht und die Station personell überlastet ist und keine Alternative besteht",
      "D": "Wenn der Oberarzt die Maßnahme mündlich anordnet"
    },
    "answer": "B",
    "explanation": "Ärztliche Zwangsmaßnahmen sind an enge Voraussetzungen gebunden: fehlende Einsichtsfähigkeit, Notwendigkeit, Verhältnismäßigkeit, Überzeugungsversuch und Genehmigung.",
    "id": 849
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Kriterien gehören zur Prüfung der Einwilligungsfähigkeit?",
    "options": {
      "A": "Orientierung zu Zeit, Ort und Person und ein bestimmter Punktwert im Mini-Mental-Test",
      "B": "Zustimmung zum ärztlichen Vorschlag und Unterschrift auf dem Formular",
      "C": "Informationen verstehen, auf sich beziehen, abwägen und eine Wahl äußern",
      "D": "Fehlen einer Diagnose aus dem psychiatrischen Formenkreis"
    },
    "answer": "C",
    "explanation": "Die Einwilligungsfähigkeit ist entscheidungsbezogen und nicht diagnosebezogen. Verständnis, Bewertung, Urteilsbildung und Ausdruck der Wahl werden geprüft.",
    "id": 850
  },
  {
    "domain": "psychiatrie",
    "question": "Ein 68-jähriger Patient wird nach einer Hüftoperation nachts verwirrt, optisch halluzinierend und unruhig. Welcher erste Schritt ist am sinnvollsten?",
    "options": {
      "A": "Hochdosiert Benzodiazepine als Mittel der ersten Wahl geben",
      "B": "Auslöser suchen und behandeln, etwa Schmerz, Infekt, Harnverhalt, Medikamente, Elektrolyte",
      "C": "Den Patienten in einem abgedunkelten Raum ruhigstellen",
      "D": "Eine umfassende Demenzdiagnostik mit Liquorpunktion und Bildgebung veranlassen, bevor weitere Schritte folgen"
    },
    "answer": "B",
    "explanation": "Das Delir ist eine Folge organischer Ursachen. Benzodiazepine verschlechtern es meist, außer beim Alkohol- oder Benzodiazepinentzug.",
    "id": 851
  },
  {
    "domain": "psychiatrie",
    "question": "Bei welchem Delir sind Benzodiazepine Mittel der ersten Wahl?",
    "options": {
      "A": "Beim postoperativen Delir älterer Patienten",
      "B": "Beim Delirium tremens im Rahmen des Alkoholentzugs",
      "C": "Beim Delir durch Anticholinergika",
      "D": "Beim Delir bei Demenz mit Lewy-Körperchen"
    },
    "answer": "B",
    "explanation": "Im Alkoholentzug dämpfen Benzodiazepine die Hyperaktivität des Nervensystems und verhindern Krampfanfälle. Sonst verstärken sie meist die Verwirrtheit.",
    "id": 852
  },
  {
    "domain": "psychiatrie",
    "question": "Ein alkoholkranker Patient mit Mangelernährung kommt mit Verwirrtheit und Augenmotilitätsstörung. Was ist vor der Glukosegabe wichtig?",
    "options": {
      "A": "Folsäure oral, um die Blutbildung zu fördern und eine megaloblastäre Anämie zu behandeln",
      "B": "Vitamin C intravenös, um Entzug zu mildern",
      "C": "Kalium oral zur Rhythmusstabilisierung",
      "D": "Thiamin parenteral, um eine Wernicke-Enzephalopathie zu behandeln oder zu verhindern"
    },
    "answer": "D",
    "explanation": "Glukose ohne Thiamin kann die Wernicke-Enzephalopathie auslösen oder verschlimmern. Thiamin wird daher zuerst oder gleichzeitig gegeben.",
    "id": 853
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Symptomkonstellation passt zum Delirium tremens?",
    "options": {
      "A": "Apathie, Hypersomnie und verlangsamter Puls am ersten Tag nach Beginn der Abstinenz mit klarem Bewusstsein",
      "B": "Isolierte Krampfanfälle ohne vegetative Zeichen nach einer Woche",
      "C": "Verfolgungswahn bei klarem Bewusstsein und ohne Tremor",
      "D": "Tremor, vegetative Übererregbarkeit, Desorientierung und Halluzinationen nach 48 bis 72 Stunden"
    },
    "answer": "D",
    "explanation": "Das Vollbild entsteht typischerweise nach zwei bis drei Tagen. Neben Halluzinationen bestehen Tachykardie, Schwitzen und Fieber.",
    "id": 854
  },
  {
    "domain": "psychiatrie",
    "question": "Was empfiehlt die Nationale Versorgungsleitlinie bei einer leichten Episode einer unipolaren Depression?",
    "options": {
      "A": "Sofortige Gabe eines Antidepressivums in Höchstdosis mit Kombination eines Antipsychotikums",
      "B": "Aktiv-abwartende Begleitung und Psychoedukation, gegebenenfalls Psychotherapie",
      "C": "Elektrokonvulsionstherapie als Erstlinie",
      "D": "Lithium als Monotherapie"
    },
    "answer": "B",
    "explanation": "Bei leichter Symptomatik ist der Nutzen von Antidepressiva begrenzt. Bei mittelgradigen und schweren Episoden steigt ihr Stellenwert, die Kombination mit Psychotherapie wird empfohlen.",
    "id": 855
  },
  {
    "domain": "psychiatrie",
    "question": "Nach welcher Zeit wird bei einem Antidepressivum frühestens beurteilt, ob die Wirkung ausreicht?",
    "options": {
      "A": "Nach zwei bis vier Wochen in ausreichender Dosis",
      "B": "Nach 24 Stunden bei hochdosierter Therapie",
      "C": "Nach 3 Tagen",
      "D": "Nach 3 Monaten"
    },
    "answer": "A",
    "explanation": "Der Wirkeintritt erfolgt verzögert. Eine frühe Besserung von Schlaf oder Antrieb kann auf eine Response hinweisen.",
    "id": 856
  },
  {
    "domain": "psychiatrie",
    "question": "Wie lange soll nach Remission einer depressiven Episode das Antidepressivum mindestens fortgeführt werden?",
    "options": {
      "A": "Etwa vier bis neun Monate",
      "B": "Etwa zwei Wochen",
      "C": "Bis zur nächsten Vorstellung nach einem Monat",
      "D": "Mindestens fünf Jahre schon nach der ersten Episode"
    },
    "answer": "A",
    "explanation": "Die Erhaltungstherapie senkt das Rückfallrisiko. Bei wiederkehrenden Episoden ist eine längere Prophylaxe angezeigt.",
    "id": 857
  },
  {
    "domain": "psychiatrie",
    "question": "Eine Patientin mit schwerer Depression, Nahrungsverweigerung und Suizidalität spricht auf zwei Antidepressiva nicht an. Welche Option ist leitliniengerecht?",
    "options": {
      "A": "Dauerhafte Dosissteigerung des Antidepressivums über die Zulassung hinaus",
      "B": "Lichttherapie ohne weitere Behandlung",
      "C": "Elektrokonvulsionstherapie bei schwerer therapieresistenter Depression",
      "D": "Verzicht auf weitere Therapie"
    },
    "answer": "C",
    "explanation": "Die EKT ist bei schwerer oder therapieresistenter Depression und Katatonie wirksam. Sie erfolgt unter Narkose mit Muskelrelaxation.",
    "id": 858
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Dauer von antipsychotischer Behandlung ist vor der Feststellung einer Therapieresistenz bei Schizophrenie nötig?",
    "options": {
      "A": "Ein Versuch von zwei Wochen",
      "B": "Zwei adäquate Versuche mit verschiedenen Antipsychotika über je mindestens sechs Wochen",
      "C": "Drei Versuche von je zwei Tagen",
      "D": "Ein einzelner Versuch von sechs Monaten mit demselben Präparat in stetig steigender Dosis ohne Wechsel"
    },
    "answer": "B",
    "explanation": "Nach unzureichender Wirkung zweier ausreichend dosierter Mittel gilt die Schizophrenie als therapieresistent. Dann ist Clozapin indiziert.",
    "id": 859
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Kontrolle ist unter Clozapin zwingend?",
    "options": {
      "A": "Regelmäßige Bestimmung der neutrophilen Granulozyten (Agranulozytose)",
      "B": "Monatliche Bestimmung der Schilddrüsenwerte wegen des Risikos einer Hypothyreose",
      "C": "Jährliche Kontrolle des Augeninnendrucks",
      "D": "Wöchentliche Untersuchung auf Gicht"
    },
    "answer": "A",
    "explanation": "Clozapin kann eine Agranulozytose auslösen. Zusätzlich sind Myokarditis, Krampfanfälle und Obstipation relevant.",
    "id": 860
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Substanz wird bei Frühdyskinesie nach Haloperidol akut gegeben?",
    "options": {
      "A": "Lorazepam in einer Dauertherapie",
      "B": "Metoclopramid",
      "C": "Biperiden",
      "D": "Lithium"
    },
    "answer": "C",
    "explanation": "Die Frühdyskinesie spricht auf Anticholinergika an. Haloperidol hat ein hohes Risiko für extrapyramidale Nebenwirkungen.",
    "id": 861
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient hat unter Neuroleptika Fieber, Rigor, Bewusstseinstrübung und CK von 12.000 U/l. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Serotoninsyndrom",
      "B": "Katatone Schizophrenie ohne Medikamentenwirkung",
      "C": "Malignes neuroleptisches Syndrom",
      "D": "Tardive Dyskinesie"
    },
    "answer": "C",
    "explanation": "Die Kombination aus Fieber, Rigor, Bewusstseinsstörung und CK-Erhöhung ist typisch. Das Neuroleptikum wird abgesetzt, die Therapie erfolgt intensivmedizinisch.",
    "id": 862
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient nimmt Sertralin und Tramadol und entwickelt Klonus, Hyperreflexie, Schwitzen und Fieber. Welche Diagnose liegt nahe?",
    "options": {
      "A": "Serotoninsyndrom",
      "B": "Malignes neuroleptisches Syndrom",
      "C": "Maligne Hyperthermie",
      "D": "Akute intermittierende Porphyrie"
    },
    "answer": "A",
    "explanation": "Der Klonus mit Hyperreflexie unterscheidet das Serotoninsyndrom vom malignen neuroleptischen Syndrom, das mit Rigor und Hyporeflexie einhergeht.",
    "id": 863
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Serumspiegel wird bei der Lithium-Erhaltungstherapie typischerweise angestrebt?",
    "options": {
      "A": "2,0 bis 2,5 mmol/l",
      "B": "0,1 bis 0,2 mmol/l",
      "C": "0,6 bis 0,8 mmol/l",
      "D": "3,0 bis 3,5 mmol/l"
    },
    "answer": "C",
    "explanation": "Die therapeutische Breite von Lithium ist gering. Bei höheren Spiegeln drohen Intoxikationen mit Tremor, Ataxie und Krampfanfällen.",
    "id": 864
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Begleitmedikation kann den Lithiumspiegel gefährlich erhöhen?",
    "options": {
      "A": "Ein nichtsteroidales Antirheumatikum oder ein ACE-Hemmer",
      "B": "Ein Protonenpumpenhemmer zur Magenschonung bei Therapie",
      "C": "Ein inhalatives Steroid",
      "D": "Ein Vitamin-D-Präparat"
    },
    "answer": "A",
    "explanation": "NSAR, ACE-Hemmer und Thiazide vermindern die renale Lithiumausscheidung. Auch Dehydratation erhöht den Spiegel.",
    "id": 865
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Einschränkung gilt für Valproat bei Frauen im gebärfähigen Alter?",
    "options": {
      "A": "Es ist in der Schwangerschaft Mittel der ersten Wahl",
      "B": "Es ist ohne Einschränkung einsetzbar, da es als bewährtes Antiepileptikum auch in der Schwangerschaft als unbedenklich gilt",
      "C": "Es ist bei Frauen über 50 Jahren verboten",
      "D": "Nur im Rahmen eines Schwangerschaftsverhütungsprogramms, wegen hoher Teratogenität"
    },
    "answer": "D",
    "explanation": "Valproat erhöht das Risiko für Fehlbildungen und neurokognitive Entwicklungsstörungen. Es wird bei Frauen im gebärfähigen Alter nur unter strengen Bedingungen verordnet.",
    "id": 866
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Therapie wird bei einer Zwangsstörung mit mittlerem bis schwerem Schweregrad bevorzugt empfohlen?",
    "options": {
      "A": "Benzodiazepine als Dauermedikation über mehrere Monate zur Dämpfung der Angst und der Zwangsgedanken",
      "B": "Psychoanalyse über viele Jahre",
      "C": "Kognitive Verhaltenstherapie mit Exposition und Reaktionsverhinderung, ggf. mit SSRI",
      "D": "Neuroleptika als Monotherapie"
    },
    "answer": "C",
    "explanation": "Exposition mit Reaktionsverhinderung ist die wirksamste Psychotherapie. SSRI werden oft höher dosiert als bei Depression.",
    "id": 867
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Behandlung ist bei Posttraumatischer Belastungsstörung vorrangig?",
    "options": {
      "A": "Traumafokussierte Psychotherapie",
      "B": "Benzodiazepine über Wochen",
      "C": "Debriefing unmittelbar nach dem Ereignis als Pflichtmaßnahme",
      "D": "Dauermedikation mit Neuroleptika"
    },
    "answer": "A",
    "explanation": "Traumafokussierte Verfahren wie Verhaltenstherapie oder EMDR sind wirksam. Benzodiazepine können die Verarbeitung stören und Abhängigkeit fördern.",
    "id": 868
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Psychotherapie hat bei der Borderline-Persönlichkeitsstörung die beste Evidenz?",
    "options": {
      "A": "Ein unstrukturiertes Gesprächsangebot ohne Skillstraining",
      "B": "Reine Pharmakotherapie mit Benzodiazepinen",
      "C": "Hypnotherapie",
      "D": "Dialektisch-behaviorale Therapie"
    },
    "answer": "D",
    "explanation": "Die DBT kombiniert Skillstraining, Einzelgespräche und Krisenplan. Medikamente haben nur begleitende Bedeutung.",
    "id": 869
  },
  {
    "domain": "psychiatrie",
    "question": "Eine 19-jährige Patientin mit Anorexia nervosa hat BMI 12,5 und beginnt eine stationäre Ernährung. Welche Gefahr ist in den ersten Tagen besonders zu beachten?",
    "options": {
      "A": "Das Refeeding-Syndrom mit Hypophosphatämie, Hypokaliämie und Herzrhythmusstörungen",
      "B": "Ein deutlicher Blutzuckeranstieg mit Ketoazidose und Dehydratation der Patientin",
      "C": "Eine Hypernatriämie durch Sondenkost",
      "D": "Eine Überlastung der Nieren mit Hyperkalzämie"
    },
    "answer": "A",
    "explanation": "Bei Mangelernährung verschieben sich bei Wiederernährung Elektrolyte in die Zellen. Phosphat, Kalium, Magnesium und Thiamin werden kontrolliert und ersetzt.",
    "id": 870
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Substanz wird bei Katatonie als erste Wahl gegeben?",
    "options": {
      "A": "Haloperidol",
      "B": "Fluoxetin",
      "C": "Lithium",
      "D": "Lorazepam"
    },
    "answer": "D",
    "explanation": "Benzodiazepine lösen katatone Symptome oft rasch. Antipsychotika können verschlechtern oder ein malignes neuroleptisches Syndrom auslösen. Bei Therapieversagen kommt die EKT in Betracht.",
    "id": 871
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Substanz wird bei der Substitutionsbehandlung der Opioidabhängigkeit eingesetzt?",
    "options": {
      "A": "Methadon oder Buprenorphin",
      "B": "Naloxon als Dauertherapie",
      "C": "Clonidin als Mittel zur Langzeittherapie",
      "D": "Diazepam als Dauersubstitution"
    },
    "answer": "A",
    "explanation": "Substitutionsmittel unterliegen dem Betäubungsmittelrecht. Naloxon wirkt als Antidot bei Überdosierung.",
    "id": 872
  },
  {
    "domain": "psychiatrie",
    "question": "Welches Antidot wird bei Atemdepression durch Opioide gegeben?",
    "options": {
      "A": "Flumazenil als Standard",
      "B": "Physostigmin zur Atemanregung",
      "C": "Naloxon, wegen kurzer Wirkdauer mit Überwachung auf Rebound",
      "D": "Atropin zur Frequenzsteigerung und Atemstimulation"
    },
    "answer": "C",
    "explanation": "Naloxon hebt die Opioidwirkung auf. Die Wirkdauer ist kürzer als die vieler Opioide, daher ist eine Nachbeobachtung nötig.",
    "id": 873
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Therapie wird bei leichter bis mittelschwerer Alzheimer-Demenz in Leitlinien erwogen?",
    "options": {
      "A": "Ein Benzodiazepin zur Verbesserung der Kognition",
      "B": "Ein Cholinesterasehemmer wie Donepezil, mit begrenztem Nutzen",
      "C": "Ein Antipsychotikum zur Verbesserung des Gedächtnisses",
      "D": "Ein Opioid zur Verbesserung der Stimmung"
    },
    "answer": "B",
    "explanation": "Cholinesterasehemmer können Kognition und Alltagsfunktion geringfügig bessern. Antipsychotika erhöhen bei Demenz die Sterblichkeit.",
    "id": 874
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Warnung besteht für Antipsychotika bei älteren Patienten mit Demenz?",
    "options": {
      "A": "Verbesserung der Kognition",
      "B": "Reduktion der Sturzgefahr",
      "C": "Erhöhung der Lebenserwartung bei Demenz",
      "D": "Erhöhtes Risiko für Schlaganfall und Mortalität"
    },
    "answer": "D",
    "explanation": "Antipsychotika sind bei Demenz nur bei schweren Symptomen, kurzzeitig und nach Nutzen-Risiko-Abwägung einzusetzen.",
    "id": 875
  },
  {
    "domain": "psychiatrie",
    "question": "Welches Medikament ist bei einer Panikstörung langfristig Mittel der ersten Wahl?",
    "options": {
      "A": "Ein Benzodiazepin über Monate",
      "B": "Ein Betablocker als Therapie der ersten Wahl bei Herzklopfen",
      "C": "Ein Opioid bei Bedarf",
      "D": "Ein SSRI, kombiniert oder alternativ mit kognitiver Verhaltenstherapie"
    },
    "answer": "D",
    "explanation": "Benzodiazepine wirken schnell, bergen aber Abhängigkeitsrisiko und sind nur kurzfristig vertretbar.",
    "id": 876
  },
  {
    "domain": "psychiatrie",
    "question": "Welches Merkmal unterscheidet eine bipolare Störung Typ I von Typ II?",
    "options": {
      "A": "Typ I verlangt mindestens eine Manie, Typ II Hypomanien und Depressionen",
      "B": "Typ I verlangt Hypomanie, Typ II Manie",
      "C": "Typ II verlangt psychotische Symptome",
      "D": "Typ I verlangt eine depressive Episode, aber keine manische oder hypomanische Phase"
    },
    "answer": "A",
    "explanation": "Das Kriterium einer vollen manischen Episode kennzeichnet den Typ I. Typ II ist durch Hypomanien und Depressionen definiert.",
    "id": 877
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Behandlungsansatz ist bei einer akuten Manie mit Fremdgefährdung angebracht?",
    "options": {
      "A": "Ein Antidepressivum als Monotherapie zur Stimmungsstabilisierung während der Episode",
      "B": "Ein Antipsychotikum, ggf. mit Lithium oder Valproat, bei gesicherter Umgebung",
      "C": "Ein Lichtprogramm",
      "D": "Eine Gesprächstherapie ohne Medikation"
    },
    "answer": "B",
    "explanation": "Antidepressiva können Manien auslösen oder verstärken. Bei Fremdgefährdung sind Sicherung und gegebenenfalls Unterbringung zu prüfen.",
    "id": 878
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Aussage zur Akathisie unter Antipsychotika ist richtig?",
    "options": {
      "A": "Quälende innere Unruhe mit Bewegungsdrang, oft mit Agitation verwechselt",
      "B": "Sie äußert sich als Muskelsteife mit Fieber",
      "C": "Sie ist eine Spätfolge nach Jahren der Behandlung mit Antipsychotika",
      "D": "Sie tritt bei Clozapin vermehrt auf und erfordert dessen sofortiges Absetzen"
    },
    "answer": "A",
    "explanation": "Betablocker oder eine Dosisreduktion helfen. Eine Verwechslung mit Psychose führt zu Dosissteigerung und Verschlechterung.",
    "id": 879
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Substanz erhöht bei Antipsychotika das QTc-Intervall besonders und erfordert EKG-Kontrollen?",
    "options": {
      "A": "Lorazepam",
      "B": "Haloperidol, besonders in hoher Dosis und intravenös",
      "C": "Aripiprazol bei niedriger Dosis mit EKG-Kontrolle",
      "D": "Lithium bei normalem Spiegel"
    },
    "answer": "B",
    "explanation": "QTc-Verlängerung kann Torsade-de-pointes-Tachykardien auslösen. Elektrolyte werden ausgeglichen und Kombinationen vermieden.",
    "id": 880
  },
  {
    "domain": "psychiatrie",
    "question": "Welche metabolischen Kontrollen sind unter Antipsychotika wie Olanzapin regelmäßig erforderlich?",
    "options": {
      "A": "Die Schilddrüsenwerte",
      "B": "Ein Blutbild",
      "C": "Gewicht, Taille, Blutzucker oder HbA1c, Blutfette und Blutdruck",
      "D": "Die Leberwerte und das Blutbild nach etwa einem Jahr"
    },
    "answer": "C",
    "explanation": "Olanzapin und Clozapin haben ein hohes metabolisches Risiko. Regelmäßige Kontrollen gehören zum Standard.",
    "id": 881
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient mit schizophrener Psychose lehnt orale Medikation ab, ist aber einsichtsfähig. Welche Option ist zulässig?",
    "options": {
      "A": "Verabreichung des Depots gegen den erklärten Willen des Patienten",
      "B": "Heimliche Gabe im Essen",
      "C": "Entlassung ohne Gespräch",
      "D": "Gemeinsame Entscheidung, gegebenenfalls Depotpräparat mit Zustimmung"
    },
    "answer": "D",
    "explanation": "Bei erhaltener Einwilligungsfähigkeit gilt Selbstbestimmung. Depotpräparate können die Adhärenz verbessern, setzen aber Zustimmung voraus.",
    "id": 882
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Aussage zu ADHS im Erwachsenenalter ist richtig?",
    "options": {
      "A": "Die Diagnose ist erst ab 40 Jahren möglich",
      "B": "Die Diagnose beruht auf einem Laborwert",
      "C": "Die Diagnose verlangt Symptome seit der Kindheit und Beeinträchtigung in mehreren Bereichen",
      "D": "Die Diagnose verlangt, dass im Alltag und im Beruf keine Beeinträchtigung besteht, die behandelt werden müsste"
    },
    "answer": "C",
    "explanation": "Eine Erstmanifestation im Erwachsenenalter spricht eher für eine andere Ursache. Medikamentöse Optionen sind Stimulanzien und Atomoxetin.",
    "id": 883
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Empfehlung gilt bei Verdacht auf Suizidalität nach der Entlassung aus einer psychiatrischen Klinik?",
    "options": {
      "A": "Die Kontaktaufnahme sollte nach drei Monaten erfolgen",
      "B": "Ein Krisenplan ist bei Minderjährigen nötig",
      "C": "Eine Nachsorge belastet die Patienten und wird deshalb bei stabilem Befund vermieden, um Rückfälle zu verhindern",
      "D": "Zeitnahe ambulante Anbindung und Krisenplan, da die Zeit nach Entlassung besonders riskant ist"
    },
    "answer": "D",
    "explanation": "Die ersten Wochen nach Entlassung haben ein hohes Suizidrisiko. Strukturierte Nachsorge, Telefonkontakt und Zugangsbeschränkung zu Mitteln helfen.",
    "id": 884
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Aussage zur Behandlung der Schlafstörung bei Insomnie ist leitliniengerecht?",
    "options": {
      "A": "Benzodiazepine sind Dauertherapie der Wahl",
      "B": "Kognitive Verhaltenstherapie für Insomnie ist Erstlinie, Hypnotika nur kurzfristig",
      "C": "Alkohol am Abend verbessert den Schlaf",
      "D": "Ein Schlafmittel wird ohne Befristung verordnet, solange der Patient Beschwerden angibt"
    },
    "answer": "B",
    "explanation": "Die KVT-I wirkt nachhaltig. Benzodiazepine und Z-Substanzen sollen nur kurzzeitig eingesetzt werden.",
    "id": 885
  },
  {
    "domain": "paediatrie",
    "question": "Ein 24 Tage alter Säugling wird mit 38,4 °C rektal und trinkschwach vorgestellt. Was ist das richtige Vorgehen?",
    "options": {
      "A": "Ambulante Beobachtung mit fiebersenkender Therapie und Kontrolle bei der Kinderärztin in zwei Tagen.",
      "B": "Stationäre Aufnahme mit Sepsisdiagnostik einschließlich Liquor und früher intravenöser Antibiose.",
      "C": "Abwarten ohne Labor, da Fieber im ersten Lebensmonat meist durch Zahnen oder Impfreaktionen bedingt ist.",
      "D": "Orale Antibiose mit Amoxicillin zu Hause und telefonische Rücksprache am Folgetag."
    },
    "answer": "B",
    "explanation": "Fieber im frühen Säuglingsalter gilt als Notfall, weil eine invasive bakterielle Infektion nicht klinisch sicher auszuschließen ist. Es folgt eine Sepsisdiagnostik und meist eine stationäre intravenöse Therapie.",
    "id": 886
  },
  {
    "domain": "paediatrie",
    "question": "Welche Antibiotikakombination ist bei vermuteter Neugeborenensepsis jenseits der ersten Lebenstage häufig die empirische Standardwahl?",
    "options": {
      "A": "Ciprofloxacin als Monotherapie, weil es Meningen und Blut gleichermaßen gut erreicht.",
      "B": "Gentamicin als Monotherapie über drei Tage, weil es gegen Listerien am besten wirkt.",
      "C": "Ampicillin plus ein Cephalosporin der dritten Generation wie Cefotaxim.",
      "D": "Clindamycin kombiniert mit Doxycyclin, da es Gram-positive und atypische Keime abdeckt."
    },
    "answer": "C",
    "explanation": "Ampicillin deckt Listerien und Enterokokken, ein Cephalosporin deckt Gram-negative Erreger und Meningitis. Fluorchinolone und Tetrazykline sind bei Neugeborenen nicht Mittel der ersten Wahl.",
    "id": 887
  },
  {
    "domain": "paediatrie",
    "question": "Ein 18 Monate altes Kind hat 39,5 °C seit zwei Tagen, die Mutter berichtet über Trinkverweigerung und wenig Urin. Welche Untersuchung ist vor einer Antibiose zwingend zu veranlassen?",
    "options": {
      "A": "Eine Urindiagnostik per Katheter oder suprapubischer Punktion, nicht per Beutelurin.",
      "B": "Ein Beutelurin zur Kultur, weil die Gewinnung am einfachsten und fehlerfrei ist.",
      "C": "Eine Röntgenaufnahme des Thorax, weil Fieber ohne Husten auf eine Pneumonie hinweist.",
      "D": "Eine Lumbalpunktion bei allen Kindern unter zwei Jahren mit Fieber."
    },
    "answer": "A",
    "explanation": "Beutelurin ist stark kontaminationsanfällig. Für eine verlässliche Kultur sind Katheter- oder Punktionsurin erforderlich. Röntgen und Lumbalpunktion sind nicht routinemäßig indiziert.",
    "id": 888
  },
  {
    "domain": "paediatrie",
    "question": "Ein dreijähriges Kind hat einen bellenden Husten, inspiratorischen Stridor in Ruhe und eine leichte Einziehung. Welche Therapie ist zuerst angezeigt?",
    "options": {
      "A": "Dexamethason oral (etwa 0,15 mg/kg) und bei Stridor in Ruhe zusätzlich Adrenalin inhalativ.",
      "B": "Salbutamol inhalativ, weil der Husten durch eine Bronchokonstriktion verursacht wird.",
      "C": "Amoxicillin oral über sieben Tage, weil ein bakterieller Erreger als Auslöser gilt.",
      "D": "Ein Hustenstiller mit Codein und Dampfinhalationen, um die Atemwege zu befeuchten."
    },
    "answer": "A",
    "explanation": "Der Pseudokrupp ist eine virale Laryngotracheitis. Glukokortikoide sind Standard, bei Stridor in Ruhe wird Adrenalin inhaliert. Antibiotika wirken nicht.",
    "id": 889
  },
  {
    "domain": "paediatrie",
    "question": "Ein 5 Monate alter Säugling hat Tachypnoe, Einziehungen und diffuse Rasselgeräusche mit Giemen. Er trinkt noch mäßig. Welche Aussage zur Bronchiolitis ist richtig?",
    "options": {
      "A": "Ein Antibiotikum ist erforderlich, weil bakterielle Superinfektionen bei der Bronchiolitis die Regel sind.",
      "B": "Supportive Therapie mit Sauerstoff, Nasenpflege und Ernährung, ohne routinemäßige Bronchodilatatoren.",
      "C": "Systemische Steroide verkürzen den Verlauf und werden in der Leitlinie als Standard empfohlen.",
      "D": "Regelmäßig inhaliertes Salbutamol verbessert den Verlauf deutlich und gehört zum Basisprogramm."
    },
    "answer": "B",
    "explanation": "Bronchiolitis ist meist durch RSV ausgelöst. Evidenz für Antibiotika, Steroide oder Salbutamol als Routine fehlt, die Therapie ist unterstützend.",
    "id": 890
  },
  {
    "domain": "paediatrie",
    "question": "Ein ansonsten gesundes Kind hat einen Fieberkrampf: generalisiert, 3 Minuten, danach wieder wach, Alter 20 Monate. Wie ist die Einordnung?",
    "options": {
      "A": "Einfacher Fieberkrampf, keine Dauertherapie, Beratung der Eltern und Notfallanleitung.",
      "B": "Komplizierter Fieberkrampf, weil er generalisiert war, es folgt eine Dauertherapie mit Valproat.",
      "C": "Symptomatische Epilepsie, es folgt ein MRT in Narkose und eine antikonvulsive Dauerprophylaxe.",
      "D": "Status epilepticus, weil ein Krampf mit Fieber als lebensbedrohlicher Zustand gilt."
    },
    "answer": "A",
    "explanation": "Der einfache Fieberkrampf ist generalisiert, kürzer als 15 Minuten und tritt nur einmal in 24 Stunden auf. Eine Dauermedikation wird nicht empfohlen.",
    "id": 891
  },
  {
    "domain": "paediatrie",
    "question": "Ein 12 kg schweres Kind hat einen generalisierten Krampfanfall seit 6 Minuten, es gibt keinen venösen Zugang. Welches Medikament ist präklinisch sinnvoll?",
    "options": {
      "A": "Phenytoin oral als Tablette, weil die Aufnahme über den Magen schnell erfolgt.",
      "B": "Midazolam bukkal oder nasal oder Diazepam rektal in altersgerechter Dosis, bei unter 15 kg rektal 5 mg Diazepam.",
      "C": "Paracetamol rektal, weil Fieber den Krampf aufrechterhält und die Temperatur gesenkt werden muss.",
      "D": "Haloperidol intramuskulär, um die motorische Unruhe wirksam zu dämpfen."
    },
    "answer": "B",
    "explanation": "Bei fehlendem Zugang werden Benzodiazepine bukkal, nasal oder rektal gegeben. Diazepam rektal: 5 mg bei weniger als 15 kg, 10 mg ab 15 kg.",
    "id": 892
  },
  {
    "domain": "paediatrie",
    "question": "Ein dreijähriges Kind wiegt nach der APLS-Formel (Alter plus 4, mal 2) geschätzt wie viel?",
    "options": {
      "A": "Etwa 14 kg.",
      "B": "Etwa 10 kg.",
      "C": "Etwa 18 kg.",
      "D": "Etwa 12 kg."
    },
    "answer": "A",
    "explanation": "(3 + 4) mal 2 ergibt 14 kg. Die Formel dient der schnellen Schätzung im Notfall für Kinder von 1 bis 5 Jahren.",
    "id": 893
  },
  {
    "domain": "paediatrie",
    "question": "Wie hoch ist die Adrenalindosis bei der Reanimation eines Kindes mit 20 kg, wenn 10 Mikrogramm pro kg intravenös oder intraossär gegeben werden sollen?",
    "options": {
      "A": "20 Mikrogramm, entsprechend 0,2 ml einer 1:10.000-Lösung.",
      "B": "2 mg, entsprechend 20 ml einer 1:10.000-Lösung.",
      "C": "200 Mikrogramm, entsprechend 2 ml einer 1:10.000-Lösung.",
      "D": "100 Mikrogramm, entsprechend 1 ml einer 1:10.000-Lösung."
    },
    "answer": "C",
    "explanation": "10 Mikrogramm pro kg mal 20 kg ergeben 200 Mikrogramm. Eine 1:10.000-Lösung enthält 100 Mikrogramm pro ml, also 2 ml.",
    "id": 894
  },
  {
    "domain": "paediatrie",
    "question": "Welches Verhältnis von Thoraxkompressionen zu Beatmungen gilt bei der Reanimation von Kindern durch zwei professionelle Helfer nach den ERC-Leitlinien?",
    "options": {
      "A": "15 Kompressionen zu 2 Beatmungen nach fünf initialen Beatmungen.",
      "B": "30 Kompressionen zu 2 Beatmungen ohne initiale Beatmungen.",
      "C": "3 Kompressionen zu 1 Beatmung nach fünf initialen Beatmungen.",
      "D": "5 Kompressionen zu 1 Beatmung nach drei initialen Beatmungen."
    },
    "answer": "A",
    "explanation": "Bei Kindern ist die Hypoxie häufig die Ursache. Nach fünf Anfangsbeatmungen gilt 15:2 für professionelle Helfer.",
    "id": 895
  },
  {
    "domain": "paediatrie",
    "question": "Welche Defibrillationsenergie wird bei einem Kind mit Kammerflimmern initial empfohlen?",
    "options": {
      "A": "1 Joule pro kg Körpergewicht.",
      "B": "10 Joule pro kg Körpergewicht.",
      "C": "4 Joule pro kg Körpergewicht.",
      "D": "200 Joule fest eingestellt, unabhängig vom Gewicht."
    },
    "answer": "C",
    "explanation": "Die Empfehlung lautet 4 Joule pro kg. Feste Erwachsenenenergien sind für kleine Kinder zu hoch.",
    "id": 896
  },
  {
    "domain": "paediatrie",
    "question": "Ein 8 kg schwerer Säugling im hypovolämischen Schock erhält einen ersten Flüssigkeitsbolus. Welche Menge ist üblich?",
    "options": {
      "A": "50 ml pro kg als Schnellinfusion, also 400 ml in 5 Minuten.",
      "B": "1 ml pro kg als Dauerinfusion über eine Stunde.",
      "C": "20 ml pro kg Glukose 40 Prozent als Bolus.",
      "D": "10 ml pro kg, hier 80 ml, danach erneute Beurteilung."
    },
    "answer": "D",
    "explanation": "Bei Kindern wird in kleinen Boli von 10 ml/kg gegeben, dann wird der Zustand neu bewertet. Große Volumina ohne Reevaluation sind gefährlich.",
    "id": 897
  },
  {
    "domain": "paediatrie",
    "question": "Ein 10 kg schweres Kind erhält Infusionserhaltungstherapie. Wie hoch ist der stündliche Bedarf nach der 4-2-1-Regel?",
    "options": {
      "A": "10 ml pro Stunde.",
      "B": "100 ml pro Stunde.",
      "C": "20 ml pro Stunde.",
      "D": "40 ml pro Stunde."
    },
    "answer": "D",
    "explanation": "Für die ersten 10 kg gelten 4 ml/kg/h, also 40 ml/h. Für die nächsten 10 kg kommen 2 ml/kg/h dazu.",
    "id": 898
  },
  {
    "domain": "paediatrie",
    "question": "Ein 15 kg schweres Kind soll nach der 4-2-1-Regel erhalten werden. Wie viel ml pro Stunde ergeben sich?",
    "options": {
      "A": "60 ml pro Stunde (4 ml/kg/h für alle 15 kg).",
      "B": "30 ml pro Stunde (2 ml/kg/h für alle 15 kg).",
      "C": "45 ml pro Stunde (3 ml/kg/h für alle 15 kg).",
      "D": "50 ml pro Stunde (40 plus 10)."
    },
    "answer": "D",
    "explanation": "4 mal 10 plus 2 mal 5 ergibt 50 ml/h. Bei akuter Erkrankung wird meist isotone Lösung gewählt.",
    "id": 899
  },
  {
    "domain": "paediatrie",
    "question": "Welche Zeitfenster gelten für die Früherkennungsuntersuchung U4?",
    "options": {
      "A": "3. bis 10. Lebenstag.",
      "B": "10. bis 12. Lebensmonat.",
      "C": "21. bis 24. Lebensmonat.",
      "D": "3. bis 4. Lebensmonat."
    },
    "answer": "D",
    "explanation": "U4 findet im 3. bis 4. Monat statt, U3 in der 4. bis 5. Woche, U5 im 6. bis 7. und U6 im 10. bis 12. Monat.",
    "id": 900
  },
  {
    "domain": "paediatrie",
    "question": "In welchem Zeitraum liegt die U7?",
    "options": {
      "A": "10. bis 12. Lebensmonat.",
      "B": "34. bis 36. Lebensmonat.",
      "C": "46. bis 48. Lebensmonat.",
      "D": "21. bis 24. Lebensmonat."
    },
    "answer": "D",
    "explanation": "U7 im 21. bis 24. Monat, U7a im 34. bis 36., U8 im 46. bis 48., U9 im 60. bis 64. Monat.",
    "id": 901
  },
  {
    "domain": "paediatrie",
    "question": "Eine Mutter fragt nach der Hüftsonografie ihres Säuglings. Wann wird sie im Rahmen der Früherkennung durchgeführt?",
    "options": {
      "A": "Im Rahmen der U6 im 10. bis 12. Lebensmonat.",
      "B": "Im Rahmen der U8 im 46. bis 48. Lebensmonat.",
      "C": "Im Rahmen der U3 in der 4. bis 5. Lebenswoche, bei Risikofaktoren früher.",
      "D": "Im Rahmen der U1 unmittelbar nach der Geburt im Kreißsaal des Hauses."
    },
    "answer": "C",
    "explanation": "Das Hüftscreening mit Sonografie ist Teil der U3. Bei familiärer Belastung oder Beckenendlage wird früher untersucht.",
    "id": 902
  },
  {
    "domain": "paediatrie",
    "question": "Wann wird das erweiterte Neugeborenen-Screening auf Stoffwechselerkrankungen üblicherweise abgenommen?",
    "options": {
      "A": "Am ersten Lebenstag in den ersten zwei Stunden.",
      "B": "Im Rahmen der U4 im dritten Lebensmonat.",
      "C": "Zwischen der 36. und 72. Lebensstunde.",
      "D": "In der zweiten Lebenswoche bei der Hebamme."
    },
    "answer": "C",
    "explanation": "Das Screening erfolgt nach ausreichender Milchernährung zwischen 36 und 72 Lebensstunden, sodass Befunde der Stoffwechsellage aussagekräftig sind.",
    "id": 903
  },
  {
    "domain": "paediatrie",
    "question": "Welche STIKO-Empfehlung gilt für die Grundimmunisierung gegen Pneumokokken im Säuglingsalter?",
    "options": {
      "A": "Ein 2+1-Schema im Alter von 2, 4 und 11 Monaten.",
      "B": "Eine einzelne Impfung im Alter von 12 Monaten.",
      "C": "Ein 3+1-Schema im Alter von 2, 3, 4 und 6 Monaten für alle Kinder.",
      "D": "Eine Impfung im Alter von 3 Jahren mit anschließender Auffrischung."
    },
    "answer": "A",
    "explanation": "Die STIKO empfiehlt für reif geborene Säuglinge das 2+1-Schema. Frühgeborene erhalten ein 3+1-Schema.",
    "id": 904
  },
  {
    "domain": "paediatrie",
    "question": "Ab welchem Alter wird die Rotavirus-Schluckimpfung nach STIKO begonnen und bis wann muss sie abgeschlossen sein?",
    "options": {
      "A": "Ab 6 Wochen, abgeschlossen bis zur 24. beziehungsweise 32. Lebenswoche.",
      "B": "Ab 6 Monaten, die Serie sollte bis zum zweiten Geburtstag abgeschlossen sein.",
      "C": "Ab 12 Monaten, die Serie wird ohne Altersgrenze fortgeführt.",
      "D": "Ab 2 Jahren, die Serie sollte bis zum Schulbeginn abgeschlossen sein."
    },
    "answer": "A",
    "explanation": "Die Schluckimpfung beginnt ab 6 Wochen, damit sie vor dem Altersgipfel einer Invagination abgeschlossen ist.",
    "id": 905
  },
  {
    "domain": "paediatrie",
    "question": "Zu welchen Zeitpunkten wird die erste und zweite MMR-Impfung nach STIKO empfohlen?",
    "options": {
      "A": "Die erste Dosis mit 2 Monaten, die zweite mit 4 Monaten.",
      "B": "Die erste Dosis mit 6 Jahren, die zweite mit 12 Jahren.",
      "C": "Die erste Dosis mit 12 Wochen, die zweite im Alter von 2 Jahren.",
      "D": "Die erste Dosis mit 11 bis 14 Monaten, die zweite mit 15 bis 23 Monaten."
    },
    "answer": "D",
    "explanation": "Masern-Mumps-Röteln werden zweimal gegeben, ab dem 11. Lebensmonat, mit Mindestabstand von vier Wochen.",
    "id": 906
  },
  {
    "domain": "paediatrie",
    "question": "Was empfiehlt die STIKO zur RSV-Prävention bei Neugeborenen und Säuglingen?",
    "options": {
      "A": "Eine einmalige Gabe von Nirsevimab vor oder in der ersten RSV-Saison für alle Säuglinge.",
      "B": "Eine tägliche Prophylaxe mit Oseltamivir über den gesamten Winter für Kinder unter zwei Jahren.",
      "C": "Keine Prävention, da RSV im Säuglingsalter meist symptomlos verläuft.",
      "D": "Die RSV-Impfung der Säuglinge im Alter von 6 Monaten mit einer Lebendvakzine."
    },
    "answer": "A",
    "explanation": "Die STIKO empfiehlt Nirsevimab für Neugeborene und Säuglinge in ihrer ersten RSV-Saison als passive Immunisierung.",
    "id": 907
  },
  {
    "domain": "paediatrie",
    "question": "Ein fünfjähriges Kind hat seit sechs Tagen Fieber, Konjunktivitis ohne Exsudat, Lippenrötung, Exanthem, geschwollene Halslymphknoten und Handrötung. Welche Diagnose und Therapie ist richtig?",
    "options": {
      "A": "Scharlach: Penicillin V oral für zehn Tage und keine weitere Diagnostik.",
      "B": "Masern: reine Symptomatik, Quarantäne und Vitamin A, keine Herzdiagnostik.",
      "C": "Infektiöse Mononukleose: Amoxicillin zur Verkürzung der Dauer und zur Komplikationsprophylaxe.",
      "D": "Kawasaki-Syndrom: IVIG mit Acetylsalicylsäure und Echokardiografie der Koronararterien."
    },
    "answer": "D",
    "explanation": "Fieber von mindestens fünf Tagen und vier von fünf Hauptkriterien sprechen für Kawasaki. IVIG senkt das Risiko von Koronaraneurysmen, Echokardiografie ist Pflicht.",
    "id": 908
  },
  {
    "domain": "paediatrie",
    "question": "Ein Säugling erbricht nach jeder Mahlzeit im Schwall nicht galliges Erbrochenes, ist hungrig und hat einen tastbaren Pylorus (Olive). Welche Laborkonstellation ist typisch?",
    "options": {
      "A": "Hyperchlorämische metabolische Azidose mit Hyperkaliämie.",
      "B": "Respiratorische Azidose mit Hyperkalzämie.",
      "C": "Hypochlorämische, hypokaliämische metabolische Alkalose.",
      "D": "Normale Blutgase mit isolierter Hypernatriämie."
    },
    "answer": "C",
    "explanation": "Bei der hypertrophen Pylorusstenose gehen Magensäure und Chlorid verloren. Therapie ist die Pyloromyotomie nach Ausgleich der Störungen.",
    "id": 909
  },
  {
    "domain": "paediatrie",
    "question": "Ein 9 Monate alter Säugling schreit anfallsartig, zieht die Beine an, hat blutigen Stuhl (Himbeergelee) und eine tastbare Walze im Abdomen. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Beruhigung der Eltern und Beobachtung zu Hause bei oraler Rehydrierung.",
      "B": "Sonografie zur Diagnose und anschließend Reposition, bei Ileus oder Peritonitis chirurgisch.",
      "C": "Rotavirus-Impfung als Therapie und abwartendes Vorgehen für drei Tage.",
      "D": "Ein Abführmittel zur Entleerung des Darms und Kontrolle am Folgetag."
    },
    "answer": "B",
    "explanation": "Die Invagination ist ein Notfall. Die Sonografie zeigt das Target-Zeichen, Luft- oder Flüssigkeitsreposition ist meist erfolgreich.",
    "id": 910
  },
  {
    "domain": "paediatrie",
    "question": "Ein dreijähriges Kind hat blutigen Durchfall nach Rohmilch, wird blass, oligurisch, die Thrombozyten fallen und das Kreatinin steigt. Welche Diagnose liegt nahe, und wie wird behandelt?",
    "options": {
      "A": "Akutes Abdomen bei Appendizitis, eine Antibiose mit Ciprofloxacin ist angezeigt.",
      "B": "Zöliakie-Krise, eine Glutenzufuhr ist erforderlich.",
      "C": "HUS durch EHEC, supportive Therapie ohne Antibiotika.",
      "D": "Rotavirus-Enteritis, Loperamid ist das Mittel der Wahl."
    },
    "answer": "C",
    "explanation": "Shigatoxin-bildende E. coli verursachen HUS mit Anämie, Thrombozytopenie und Nierenversagen. Antibiotika und Motilitätshemmer erhöhen das Risiko.",
    "id": 911
  },
  {
    "domain": "paediatrie",
    "question": "Ein 7-jähriges Kind mit Typ-1-Diabetes wird mit Ketoazidose (pH 7,05) aufgenommen. Wie ist die Flüssigkeitstherapie zu planen?",
    "options": {
      "A": "Langsamer Ausgleich, Insulin erst nach der ersten Volumengabe.",
      "B": "Schneller Bolus von 40 ml/kg, gefolgt von hochdosiertem Insulin als Bolus.",
      "C": "Verzicht auf Flüssigkeit und Insulingabe, um das Hirnödem zu vermeiden.",
      "D": "Natriumbikarbonat als Routinegabe zur raschen Korrektur des pH-Wertes."
    },
    "answer": "A",
    "explanation": "Ein zu schneller Volumen- oder Osmolaritätsausgleich begünstigt ein Hirnödem. Insulin (etwa 0,05 bis 0,1 IE/kg/h) beginnt nach der ersten Volumengabe.",
    "id": 912
  },
  {
    "domain": "paediatrie",
    "question": "Ein Neugeborenes hat nach 1, 5 und 10 Minuten diese Apgar-Werte: 6, 8, 9. Wie ist die Aussage zu bewerten?",
    "options": {
      "A": "Das Kind benötigte Reanimation über zehn Minuten und ist neurologisch schwer geschädigt.",
      "B": "Das Kind hat sich nach initial leicht beeinträchtigter Adaptation gut erholt.",
      "C": "Das Kind ist unauffällig, der erste Wert wird nicht bewertet.",
      "D": "Das Kind ist hypoxisch und benötigt eine Verlegung auf die Intensivstation."
    },
    "answer": "B",
    "explanation": "Der Apgar-Score bewertet fünf Kriterien mit je 0 bis 2 Punkten. Ein Anstieg auf 8 und 9 spricht für gute Erholung. Er ist kein alleiniger Prognoseparameter.",
    "id": 913
  },
  {
    "domain": "paediatrie",
    "question": "Wie lautet das Verhältnis von Thoraxkompressionen zu Beatmungen bei der Reanimation des Neugeborenen?",
    "options": {
      "A": "15 Kompressionen zu 2 Beatmungen.",
      "B": "30 Kompressionen zu 2 Beatmungen.",
      "C": "3 Kompressionen zu 1 Beatmung.",
      "D": "5 Kompressionen zu 1 Beatmung."
    },
    "answer": "C",
    "explanation": "Beim Neugeborenen steht die Beatmung im Vordergrund, daher gilt das Verhältnis 3:1 bei etwa 90 Kompressionen und 30 Beatmungen pro Minute.",
    "id": 914
  },
  {
    "domain": "paediatrie",
    "question": "Welcher Laborbefund ist für die Diagnose der Zöliakie bei einem Kind entscheidend?",
    "options": {
      "A": "Ein erhöhter CRP-Wert, weil dieser spezifisch für Glutenunverträglichkeit ist.",
      "B": "Eine erhöhte Stuhlkalprotectin-Konzentration, die eine Zöliakie sicher bestätigt.",
      "C": "Ein positiver Wasserstoff-Atemtest nach Laktosegabe.",
      "D": "tTG-IgA-Antikörper mit Gesamt-IgA, bei sehr hohen Werten ist keine Biopsie nötig."
    },
    "answer": "D",
    "explanation": "Die Serologie mit tTG-IgA und Kontrolle des Gesamt-IgA ist der erste Schritt. Bei Werten über dem Zehnfachen der Norm mit EMA ist eine Diagnose ohne Biopsie möglich.",
    "id": 915
  },
  {
    "domain": "paediatrie",
    "question": "Ein zweijähriger Junge hat Hämatome am Rücken, Ohr und Hals ohne passende Erklärung, die Eltern widersprechen sich. Wie ist vorzugehen?",
    "options": {
      "A": "Beruhigung der Eltern, die Hämatome sind bei Kleinkindern normal und bedürfen keiner Abklärung.",
      "B": "Dokumentation, Kinderschutzteam und bei akuter Gefahr das Jugendamt nach dem Kinderschutzgesetz.",
      "C": "Verzicht auf Weitergabe, weil die ärztliche Schweigepflicht nicht durchbrochen werden darf.",
      "D": "Direkte Konfrontation der Eltern mit dem Verdacht und Entlassung nach deren Stellungnahme."
    },
    "answer": "B",
    "explanation": "Hämatome an Rumpf, Ohr oder Hals bei Kindern unter vier Jahren sind verdächtig. Das KKG erlaubt unter bestimmten Voraussetzungen die Mitteilung an das Jugendamt.",
    "id": 916
  },
  {
    "domain": "paediatrie",
    "question": "Ein Mädchen entwickelt mit 7,5 Jahren eine Brustentwicklung (Tanner B2). Wie ist der Befund einzuordnen?",
    "options": {
      "A": "Als normaler Beginn, da B2 vor dem 10. Lebensjahr physiologisch ist.",
      "B": "Als Pseudopubertät durch Ernährungsfehler, es genügt eine Beratung.",
      "C": "Als verspätete Pubertät, eine Sexualhormontherapie wird eingeleitet.",
      "D": "Als Pubertas praecox, da der Beginn vor 8 Jahren liegt."
    },
    "answer": "D",
    "explanation": "Bei Mädchen spricht Brustentwicklung vor 8 Jahren, bei Jungen Hodenvolumenzunahme vor 9 Jahren für Pubertas praecox.",
    "id": 917
  },
  {
    "domain": "paediatrie",
    "question": "Ein Kind mit Verdacht auf anaphylaktische Reaktion nach Erdnuss hat Stridor, Urtikaria und Blutdruckabfall. Welche Erstmaßnahme ist richtig?",
    "options": {
      "A": "Antihistaminikum oral und Beobachtung, Adrenalin ist bei Atemstillstand erlaubt.",
      "B": "Adrenalin subkutan am Oberarm in doppelter Dosis und Abwarten der Wirkung.",
      "C": "Adrenalin i.m. in den Oberschenkel (0,01 mg/kg, maximal 0,5 mg).",
      "D": "Prednisolon oral und Entlassung nach einer Stunde Beobachtung."
    },
    "answer": "C",
    "explanation": "Adrenalin i.m. ist die lebensrettende Erstmaßnahme. Antihistaminika und Steroide wirken zu langsam und sind Zusatztherapie.",
    "id": 918
  },
  {
    "domain": "paediatrie",
    "question": "Ein Säugling hat eine 4 Wochen anhaltende Gelbsucht mit entfärbten Stühlen und dunklem Urin. Welche Untersuchung ist vorrangig?",
    "options": {
      "A": "Beobachtung, weil Gelbsucht im Neugeborenenalter physiologisch ist und von selbst verschwindet.",
      "B": "Bestimmung des direkten (konjugierten) Bilirubins und zügige Abklärung einer Gallengangsatresie.",
      "C": "Eine Phototherapie auf Verdacht, ohne weitere Diagnostik.",
      "D": "Ein Muttermilchstopp für drei Tage zur Diagnostik des Muttermilchikterus."
    },
    "answer": "B",
    "explanation": "Cholestase mit acholischen Stühlen verlangt rasche Abklärung, weil die Kasai-Operation vor der achten Lebenswoche den besten Erfolg hat.",
    "id": 919
  },
  {
    "domain": "paediatrie",
    "question": "Wie lautet die Fieberdefinition bei einem Säugling, wenn rektal gemessen wird?",
    "options": {
      "A": "Rektal gemessene Temperatur ab 36,5 °C.",
      "B": "Rektal gemessene Temperatur ab 38,0 °C.",
      "C": "Rektal gemessene Temperatur ab 40,0 °C.",
      "D": "Rektal gemessene Temperatur ab 37,0 °C."
    },
    "answer": "B",
    "explanation": "Als Fieber gilt in der Pädiatrie eine rektale Temperatur von mindestens 38,0 °C. Für Neugeborene ist dies schon ein Warnzeichen.",
    "id": 920
  },
  {
    "domain": "paediatrie",
    "question": "Welche Einzeldosis von Paracetamol wird bei Kindern üblicherweise empfohlen?",
    "options": {
      "A": "10 bis 15 mg pro kg, höchstens 60 mg/kg am Tag.",
      "B": "50 mg pro kg alle 4 Stunden ohne Tageshöchstgrenze.",
      "C": "1 mg pro kg einmalig am Tag.",
      "D": "30 mg pro kg alle 12 Stunden mit Maximaldosis von 200 mg/kg."
    },
    "answer": "A",
    "explanation": "Paracetamol wird weich dosiert, die Tagesmaximaldosis darf nicht überschritten werden, weil Überdosierungen die Leber schädigen.",
    "id": 921
  },
  {
    "domain": "paediatrie",
    "question": "Ein Säugling mit Atemnot hat Zyanose, die sich durch Sauerstoffgabe kaum bessert, und ein Geräusch ist nicht hörbar. Woran ist zu denken und welche Maßnahme steht an?",
    "options": {
      "A": "An eine einfache Bronchiolitis, die ambulant mit Inhalationen behandelt wird.",
      "B": "An einen ductusabhängigen Herzfehler, Verlegung ins Herzzentrum und Prostaglandin E1 bis zur Klärung.",
      "C": "An eine Nahrungsmittelallergie, die durch Karenz der Kuhmilch behoben wird.",
      "D": "An eine Hypoglykämie, die mit Glukose oral ausgeglichen wird."
    },
    "answer": "B",
    "explanation": "Zyanose ohne Reaktion auf Sauerstoff weist auf ein Rechts-Links-Shunt-Vitium hin. Prostaglandin E1 hält den Ductus offen.",
    "id": 922
  },
  {
    "domain": "paediatrie",
    "question": "Welchen Stellenwert hat das Pulsoxymetrie-Screening beim Neugeborenen?",
    "options": {
      "A": "Es ersetzt die körperliche Untersuchung und das Herzauskultieren.",
      "B": "Es erkennt kritische Herzfehler, auffällige Werte erfordern Echokardiografie.",
      "C": "Es misst die Bilirubinkonzentration im Blut und ersetzt die Laboruntersuchung.",
      "D": "Es dient der Messung des Blutdrucks bei Neugeborenen."
    },
    "answer": "B",
    "explanation": "Das Screening nach 24 Lebensstunden erkennt Herzfehler mit niedriger Sättigung. Auffällige Werte erfordern Kardiologie.",
    "id": 923
  },
  {
    "domain": "paediatrie",
    "question": "Ein 11-Jähriger mit Asthma bronchiale hat einen schweren Anfall, SpO2 88 Prozent unter Raumluft. Welche Therapie steht im Vordergrund?",
    "options": {
      "A": "Hustenstiller und Schleimlöser in hoher Dosis, damit der Patient besser abhustet.",
      "B": "Orale Antibiose und Bettruhe ohne weitere Medikation.",
      "C": "Beruhigungsmittel zur Anxiolyse, damit die Atemfrequenz sinkt.",
      "D": "Sauerstoff, inhalatives kurz wirksames Beta-2-Mimetikum wiederholt und systemisches Glukokortikoid."
    },
    "answer": "D",
    "explanation": "Der schwere Anfall wird mit Sauerstoff, Salbutamol und Steroid behandelt. Sedativa verschlechtern die Atmung.",
    "id": 924
  },
  {
    "domain": "paediatrie",
    "question": "Welche Aussage über die Prävention des plötzlichen Säuglingstods ist richtig?",
    "options": {
      "A": "Bauchlage ist sicherer, weil dadurch das Verschlucken von Speichel verhindert wird.",
      "B": "Ein Schlafen im Elternbett auf dem Sofa ist ideal, weil es die Bindung stärkt.",
      "C": "Rückenlage im Schlafsack, rauchfreie Umgebung, keine Kissen im Bett.",
      "D": "Ein warmes Zimmer mit dicker Zudeckung schützt vor Auskühlung und senkt das Risiko."
    },
    "answer": "C",
    "explanation": "Rückenlage, rauchfreie Umgebung, Schlafsack und Verzicht auf weiche Unterlagen senken das Risiko deutlich.",
    "id": 925
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine 31-jährige Erstgravida in der 34. SSW hat RR 156/102 mmHg bei zwei Messungen im Abstand von vier Stunden, Eiweiß im Urin 2+, keine Kopfschmerzen. Welche Diagnose trifft zu?",
    "options": {
      "A": "Chronische Hypertonie, weil der Blutdruck die Schwelle von 140/90 mmHg überschreitet",
      "B": "Gestationshypertonie, weil eine Proteinurie bei Schwangeren physiologisch ist",
      "C": "Präeklampsie, definiert durch Hypertonie nach der 20. SSW mit Proteinurie oder Organbeteiligung",
      "D": "Eklampsie, weil bereits Eiweiß im Urin besteht"
    },
    "answer": "C",
    "explanation": "Die Kombination aus neu aufgetretener Hypertonie nach der 20. SSW und Proteinurie definiert die Präeklampsie. Eine Eklampsie setzt Krampfanfälle voraus.",
    "id": 926
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Schwangere mit schwerer Präeklampsie erleidet einen generalisierten tonisch-klonischen Anfall. Welche Therapie hat Vorrang zur Anfallskontrolle und Prophylaxe weiterer Anfälle?",
    "options": {
      "A": "Diazepam als Standardmedikation für mehrere Tage bei wiederholten Anfällen",
      "B": "Phenytoin intravenös als Mittel der ersten Wahl bei Krampfanfall",
      "C": "Magnesiumsulfat intravenös als Bolus mit Erhaltungsinfusion",
      "D": "Blutdrucksenkung mit Nifedipin ohne zusätzliche antikonvulsive Therapie"
    },
    "answer": "C",
    "explanation": "Magnesiumsulfat ist das Mittel der Wahl bei Eklampsie, weil es das Rezidivrisiko stärker senkt als Benzodiazepine oder Phenytoin. Kalziumgluconat steht bei Überdosierung als Antidot bereit.",
    "id": 927
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Welches Antihypertensivum ist in der Schwangerschaft kontraindiziert?",
    "options": {
      "A": "Ein ACE-Hemmer, wegen Fetotoxizität im zweiten und dritten Trimenon",
      "B": "Methyldopa, wegen schwerer Atemdepression des Neugeborenen",
      "C": "Nifedipin retard, wegen Wehenhemmung mit Gefahr der Frühgeburt",
      "D": "Labetalol, wegen Bradykardie der Mutter und verminderter Plazentadurchblutung"
    },
    "answer": "A",
    "explanation": "ACE-Hemmer verursachen Nierenschäden und Oligohydramnie beim Feten. Methyldopa, Nifedipin und Labetalol gehören zu den bewährten Substanzen.",
    "id": 928
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei einer Schwangeren mit Präeklampsie in der Vorgeschichte soll eine medikamentöse Prävention besprochen werden. Was ist richtig?",
    "options": {
      "A": "Hoch dosiertes Heparin ab der 24. SSW",
      "B": "Kalzium als einzige Prophylaxe",
      "C": "Niedrig dosierte Acetylsalicylsäure, beginnend vor der 16. SSW, bis etwa zur 36. SSW",
      "D": "Magnesium oral über die gesamte Schwangerschaft ab dem ersten Trimenon"
    },
    "answer": "C",
    "explanation": "Bei hohem Risiko senkt niedrig dosierte ASS die Rate früher Präeklampsien, wenn sie früh begonnen wird.",
    "id": 929
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Patientin in der 35. SSW hat Oberbauchschmerz, Hämolyse, erhöhte Leberwerte (AST 220 U/l) und Thrombozyten 70/nl. Was gilt?",
    "options": {
      "A": "Schwangerschaftscholestase, bei der Ursodesoxycholsäure ausreicht",
      "B": "Akute Fettleber der Schwangerschaft, die lediglich beobachtet wird",
      "C": "Thrombotisch-thrombozytopenische Purpura, die in der Schwangerschaft nicht vorkommt",
      "D": "HELLP-Syndrom, bei dem die Entbindung nach Stabilisierung das Ziel ist"
    },
    "answer": "D",
    "explanation": "Hämolyse, erhöhte Leberenzyme und niedrige Thrombozyten bilden die Trias des HELLP-Syndroms. Die Entbindung ist die kausale Therapie.",
    "id": 930
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Nach vaginaler Geburt blutet eine Frau 800 ml, der Uterus ist weich und schlecht kontrahiert. Was wird zuerst angewendet?",
    "options": {
      "A": "Sulproston als erste Maßnahme in hoher Dosierung vor Oxytocin",
      "B": "Uterusmassage und Oxytocin als Mittel der ersten Wahl",
      "C": "Sofortige Hysterektomie, um die Blutung rasch zu beenden",
      "D": "Misoprostol als einzige Maßnahme ohne Uterusmassage"
    },
    "answer": "B",
    "explanation": "Bei Atonie wird Oxytocin zuerst gegeben, Prostaglandine folgen als nächste Stufe, die Hysterektomie ist die letzte Maßnahme.",
    "id": 931
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Nach der Geburt blutet die Patientin trotz Oxytocin weiter. Welche 4 T helfen bei der Ursachensuche?",
    "options": {
      "A": "Temperatur, Tachykardie, Tokolyse und Thrombozyten der Mutter",
      "B": "Tonus, Transfusion, Tamponade und Thrombose als Ursachenkette",
      "C": "Tonus, Trauma, Tissue (Gewebe) und Thrombin (Gerinnung)",
      "D": "Trauma, Tokolyse, Tubenligatur und Tissue der Plazenta"
    },
    "answer": "C",
    "explanation": "Die 4 T gliedern die Ursachen der postpartalen Blutung. Die Therapie richtet sich nach der gefundenen Ursache.",
    "id": 932
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei einer postpartalen Blutung soll Tranexamsäure eingesetzt werden. Wann ist der Zeitrahmen?",
    "options": {
      "A": "Möglichst früh, innerhalb von drei Stunden nach der Geburt",
      "B": "Erst nach 24 Stunden bei fortbestehender Blutung",
      "C": "Vor der Geburt als vorbeugende Maßnahme bei Risikopatientinnen",
      "D": "Nach einer Hysterektomie zur Blutstillung im Wundbett"
    },
    "answer": "A",
    "explanation": "Der Nutzen ist zeitabhängig und nimmt mit jeder Stunde Verzögerung ab.",
    "id": 933
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Im CTG zeigen sich bei jeder Wehe Dezelerationen, die erst nach dem Wehenhöhepunkt beginnen und langsam zurückkehren. Welche Ursache liegt nahe?",
    "options": {
      "A": "Kopfkompression im Geburtskanal ohne Krankheitswert",
      "B": "Uteroplazentare Insuffizienz mit drohender Hypoxie",
      "C": "Nabelschnurkompression bei Oligohydramnie mit Lageabhängigkeit",
      "D": "Mütterliche Hyperthermie ohne Folgen für das Kind"
    },
    "answer": "B",
    "explanation": "Späte Dezelerationen sprechen für eine verminderte Plazentaperfusion und sind ein Warnzeichen. Frühe Dezelerationen entsprechen der Kopfkompression.",
    "id": 934
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Das CTG zeigt abrupt einsetzende, variable Dezelerationen mit raschem Abfall und Wiederanstieg, die in der Form wechseln. Woran ist zu denken?",
    "options": {
      "A": "An eine Nabelschnurkompression",
      "B": "An eine Kopfkompression",
      "C": "An eine mütterliche Hypotonie bei Epiduralanästhesie",
      "D": "An einen Normalbefund"
    },
    "answer": "A",
    "explanation": "Variable Dezelerationen entstehen durch Nabelschnurkompression und werden durch Lageänderung oder Amnioinfusion beeinflusst.",
    "id": 935
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei der Fetalblutanalyse unter der Geburt wird ein pH von 7,18 gemessen. Was ist die richtige Folge?",
    "options": {
      "A": "Pathologischer Befund, rasche Geburtsbeendigung nötig",
      "B": "Normalbefund, die Geburt kann abwartend fortgesetzt werden",
      "C": "Grenzbefund, der in einer Stunde wiederholt werden sollte",
      "D": "Mütterliche Azidose ohne Handlungsbedarf für die Geburtsleitung"
    },
    "answer": "A",
    "explanation": "Ein pH unter 7,20 gilt als pathologisch. Werte zwischen 7,20 und 7,24 sind präpathologisch, ab 7,25 normal.",
    "id": 936
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei einer Notsectio wegen schwerer fetaler Bradykardie gilt welche Zeitvorgabe von der Entscheidung bis zur Entbindung?",
    "options": {
      "A": "Innerhalb von 60 Minuten nach der Entscheidung",
      "B": "Möglichst innerhalb von 20 Minuten",
      "C": "Innerhalb von 90 Minuten nach der Entscheidung",
      "D": "Innerhalb von sechs Stunden nach der Entscheidung"
    },
    "answer": "B",
    "explanation": "Die Entscheidungs-Entbindungs-Zeit bei Notsectio soll 20 Minuten nicht überschreiten.",
    "id": 937
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Schwangere in der 29+4 SSW hat vorzeitige Wehen, die Zervix ist verkürzt. Welche Maßnahme steht zur Verbesserung des neonatalen Outcomes im Vordergrund?",
    "options": {
      "A": "Dexamethason oral über eine Woche zur Lungenreifung und strenge Bettruhe",
      "B": "Eine Cerclage nach Wehenbeginn",
      "C": "Antenatale Lungenreifung mit Betamethason, gegebenenfalls Tokolyse zum Zeitgewinn",
      "D": "Ein Abwarten ohne Medikation"
    },
    "answer": "C",
    "explanation": "Betamethason fördert die Lungenreife, die Tokolyse verschafft Zeit zur Wirkung der Lungenreifung und für die Verlegung.",
    "id": 938
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei drohender Frühgeburt vor der 32. SSW wird zusätzlich ein Medikament zur Neuroprotektion gegeben. Welches?",
    "options": {
      "A": "Indometacin",
      "B": "Atosiban als Dauertherapie",
      "C": "Magnesiumsulfat",
      "D": "Nifedipin"
    },
    "answer": "C",
    "explanation": "Magnesiumsulfat senkt das Risiko einer Zerebralparese bei sehr frühen Frühgeburten.",
    "id": 939
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "In der 31. SSW kommt es zum vorzeitigen Blasensprung, kein Fieber, keine Wehen. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Entlassung nach Hause mit Bettruhe und Kontrolle in einer Woche",
      "B": "Sofortige Sectio ohne antenatale Lungenreifung",
      "C": "Tokolyse über mehrere Wochen ohne Antibiotika",
      "D": "Antibiotikatherapie, Lungenreifung und stationäre Überwachung"
    },
    "answer": "D",
    "explanation": "Bei vorzeitigem Blasensprung vor der 34. SSW wird latenzverlängernd antibiotisch behandelt, Lungenreifung gegeben und auf Infektzeichen kontrolliert.",
    "id": 940
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei einer Schwangeren mit positivem GBS-Abstrich in der 36. SSW beginnen Wehen. Was ist zu tun?",
    "options": {
      "A": "Verzicht auf Maßnahmen, weil GBS bei Geburt als harmlos gilt",
      "B": "Intrapartale Penicillin-G-Prophylaxe",
      "C": "Prophylaxe erst nach der Geburt beim Neugeborenen",
      "D": "Sectio zur Vermeidung der Besiedelung des Kindes"
    },
    "answer": "B",
    "explanation": "Intrapartale Prophylaxe senkt die frühe Neugeboreneninfektion. Das Screening erfolgt zwischen 35+0 und 37+6.",
    "id": 941
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Patientin mit Unterbauchschmerz, positivem Schwangerschaftstest und β-hCG 2800 IU/l hat keine intrauterine Fruchtanlage im Ultraschall, ist kreislaufstabil. Was ist zu erwägen?",
    "options": {
      "A": "Normale Frühschwangerschaft, die Beruhigung braucht",
      "B": "Blasenmole, die sofort kürettiert werden muss, danach folgt eine Kontrolle des β-hCG",
      "C": "Spontanabort ohne Bedarf an Kontrolle",
      "D": "Eine Extrauteringravidität, abhängig von Befund Methotrexat, Laparoskopie oder engmaschige Kontrolle"
    },
    "answer": "D",
    "explanation": "Ab einem β-hCG um 1500 bis 2000 sollte eine intrauterine Fruchtanlage sichtbar sein. Fehlt sie, ist eine Extrauteringravidität auszuschließen.",
    "id": 942
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Rhesus-negative Schwangere hat ein Rhesus-positives Neugeborenes. Wann ist Anti-D zu geben?",
    "options": {
      "A": "Nach der Geburt innerhalb von 72 Stunden und um die 28. SSW",
      "B": "In der 36. SSW als einmalige Gabe vor dem Termin",
      "C": "Innerhalb von zwei Wochen nach der Geburt des Kindes",
      "D": "Bei positivem Coombs-Test der Mutter während der Schwangerschaft"
    },
    "answer": "A",
    "explanation": "Die Standardprophylaxe besteht in der Gabe um die 28. SSW und nach der Geburt, um die Sensibilisierung zu verhindern.",
    "id": 943
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Welche Werte gelten beim 75-g-oGTT in der 24. bis 28. SSW als Diagnose eines Gestationsdiabetes?",
    "options": {
      "A": "Nüchtern 92 mg/dl oder mehr, nach einer Stunde 180 mg/dl oder mehr, nach zwei Stunden 153 mg/dl oder mehr, ein Wert genügt",
      "B": "Nüchtern 126 mg/dl, nach einer Stunde 200 mg/dl, nach zwei Stunden 200 mg/dl, drei Werte erforderlich",
      "C": "Nüchtern 110 mg/dl, nach einer Stunde 160 mg/dl, nach zwei Stunden 140 mg/dl, zwei Werte nötig",
      "D": "Nüchtern 100 mg/dl, nach zwei Stunden 140 mg/dl, beide Werte nötig"
    },
    "answer": "A",
    "explanation": "Die Grenzwerte für den Gestationsdiabetes sind 92, 180 und 153 mg/dl, ein erhöhter Wert genügt für die Diagnose.",
    "id": 944
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Wie sieht das gesetzliche Zervixkarzinom-Screening bei einer 40-jährigen Frau in Deutschland aus?",
    "options": {
      "A": "Jährliche Zytologie ab dem 35. Lebensjahr ohne HPV-Test",
      "B": "Kolposkopie im Abstand von fünf Jahren ab dem 35. Lebensjahr",
      "C": "Mammographie im Abstand von zwei Jahren ab dem 35. Lebensjahr",
      "D": "Alle drei Jahre HPV-Test plus Zytologie"
    },
    "answer": "D",
    "explanation": "Ab dem Alter von 35 Jahren wird alle drei Jahre mit Co-Testing untersucht, bei 20 bis 34 Jahren jährlich zytologisch.",
    "id": 945
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Für wen besteht in Deutschland das Mammographie-Screening-Programm?",
    "options": {
      "A": "Frauen ab 40 Jahren mit jährlicher Untersuchung",
      "B": "Frauen von 30 bis 50 Jahren im Abstand von fünf Jahren",
      "C": "Frauen von 50 bis 75 Jahren alle zwei Jahre",
      "D": "Frauen nach der Menopause als einmalige Untersuchung"
    },
    "answer": "C",
    "explanation": "Das Screening richtet sich an Frauen von 50 bis 75 Jahren im Abstand von zwei Jahren.",
    "id": 946
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine 63-jährige Patientin hat seit zwei Wochen eine vaginale Blutung. Die Menopause war vor 12 Jahren. Wie ist vorzugehen?",
    "options": {
      "A": "Hormontherapie mit Estradiol und Beobachtung über drei Monate bei Rückgang der Blutung",
      "B": "Transvaginale Sonographie, bei verdicktem Endometrium Hysteroskopie mit fraktionierter Abrasio oder Biopsie",
      "C": "Zytologie reicht aus",
      "D": "Kontrolle in einem Jahr"
    },
    "answer": "B",
    "explanation": "Postmenopausale Blutungen verlangen den Ausschluss eines Endometriumkarzinoms. Die Zytologie reicht dazu nicht.",
    "id": 947
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei einer 52-jährigen Frau mit BRCA1-Mutation und abgeschlossener Familienplanung wird zur Prävention beraten. Was ist richtig?",
    "options": {
      "A": "Jährliche CA-125-Bestimmung ersetzt die Operation als sichere Früherkennung",
      "B": "Hysterektomie schützt vor Brustkrebs und Eierstockkrebs",
      "C": "Risikoreduzierende Salpingo-Oophorektomie wird empfohlen",
      "D": "Familienanamnese ist für die Beratung ohne Bedeutung"
    },
    "answer": "C",
    "explanation": "Bei BRCA1 ist das Ovarialkarzinomrisiko hoch, eine Früherkennung mit CA-125 hat sich nicht bewährt.",
    "id": 948
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine 28-jährige Patientin mit chronischen Unterbauchschmerzen, Dysmenorrhoe und Kinderwunsch erhält die Verdachtsdiagnose Endometriose. Welche Therapie ist zunächst üblich?",
    "options": {
      "A": "Hysterektomie als erste Maßnahme bei Kinderwunsch",
      "B": "Hormontherapie, bei Kinderwunsch Laparoskopie",
      "C": "Antibiotika über sechs Wochen als Standardtherapie",
      "D": "Verzicht auf Therapie, da die Erkrankung von selbst abklingt"
    },
    "answer": "B",
    "explanation": "Die Therapie hängt vom Wunsch nach Schwangerschaft ab, Hormone lindern Beschwerden, aber nicht die Fertilität.",
    "id": 949
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Frau wünscht nach ungeschütztem Verkehr vor 96 Stunden eine Notfallkontrazeption. Was ist wirksam?",
    "options": {
      "A": "Ulipristalacetat oder Kupfer-Intrauterinpessar, Levonorgestrel wirkt bis 72 Stunden",
      "B": "Levonorgestrel 1,5 mg, das bis zu 120 Stunden wirkt",
      "C": "Zweite Pille am nächsten Tag ohne weitere Maßnahmen",
      "D": "Nach 72 Stunden ist eine Notfallverhütung nicht mehr möglich, abwarten"
    },
    "answer": "A",
    "explanation": "Ulipristal wirkt bis 120 Stunden, das Kupfer-IUP bis fünf Tage, Levonorgestrel nur bis 72 Stunden.",
    "id": 950
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Schwangere hat im dritten Trimenon eine schmerzlose, hellrote Blutung. Der Uterus ist weich. Was ist zu vermeiden?",
    "options": {
      "A": "Sonographie des Uterus, weil die Schallwellen das Kind gefährden",
      "B": "CTG-Überwachung, weil sie vorzeitige Wehen auslösen kann",
      "C": "Blutentnahme zur Bestimmung von Blutgruppe und Antikörpern",
      "D": "Vaginale Tastuntersuchung vor Ausschluss einer Placenta praevia"
    },
    "answer": "D",
    "explanation": "Bei Verdacht auf Placenta praevia kann die vaginale Untersuchung massive Blutung auslösen, zuerst wird sonographiert.",
    "id": 951
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Schwangere in der 37. SSW hat plötzlich starke Dauerschmerzen, einen bretthart gespannten Uterus, dunkle Blutung und pathologisches CTG. Welche Diagnose und Konsequenz?",
    "options": {
      "A": "Placenta praevia mit elektiver Sectio in einer Woche",
      "B": "Beginnende Geburt, Abwarten",
      "C": "Zervixinsuffizienz mit Cerclage",
      "D": "Vorzeitige Plazentalösung mit Notfall-Sectio"
    },
    "answer": "D",
    "explanation": "Schmerz, dunkles Blut und harter Uterus sprechen für eine Lösung, bei fetaler Gefährdung wird sofort entbunden.",
    "id": 952
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Bei der Geburt eines großen Kindes kommt es nach Geburt des Kopfes zur Schulterdystokie. Welcher erste Schritt ist angezeigt?",
    "options": {
      "A": "Kräftiger Druck auf den Fundus uteri von oben",
      "B": "Starker Zug am Kopf in Richtung Boden",
      "C": "Sofortige Sectio nach Geburt des Kopfes mit Rückschieben",
      "D": "McRoberts-Manöver mit suprapubischem Druck"
    },
    "answer": "D",
    "explanation": "Fundusdruck verklemmt die Schulter weiter. McRoberts und suprapubischer Druck lösen die Schulter in den meisten Fällen.",
    "id": 953
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Schwangere mit regulärem Zyklus erreicht 41+1 SSW ohne Wehen. Was ist zu besprechen?",
    "options": {
      "A": "Einleitung ab 41+0 anbieten, ab 41+3 empfehlen",
      "B": "Abwarten bis 43+0 SSW ohne Kontrollen",
      "C": "Einleitung erst ab 42+0 mit anschließender Sectio",
      "D": "Wöchentliche Kontrollen ohne Konsequenz bei Terminüberschreitung"
    },
    "answer": "A",
    "explanation": "Das Risiko perinataler Komplikationen steigt nach dem Termin an, daher wird die Einleitung angeboten und später empfohlen.",
    "id": 954
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Schwangere nach einer früheren Sectio quer wünscht eine vaginale Geburt. Was ist richtig?",
    "options": {
      "A": "Nach Aufklärung über das Risiko einer Uterusruptur ist ein vaginaler Geburtsversuch bei geeigneten Voraussetzungen möglich",
      "B": "Vaginale Geburt nach Sectio ist ein Ausschlusskriterium",
      "C": "Sectio ab der 34. SSW ist vorgeschrieben",
      "D": "Einleitung mit Prostaglandinen ist die bevorzugte Methode bei Zustand nach Sectio und unreifem Muttermund"
    },
    "answer": "A",
    "explanation": "Eine vorangegangene Sectio ist keine absolute Kontraindikation, Aufklärung und Voraussetzungen müssen stimmen.",
    "id": 955
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine 52-jährige Frau mit Hitzewallungen und intaktem Uterus möchte eine Hormontherapie. Was ist richtig?",
    "options": {
      "A": "Östrogen als Monotherapie, weil die Wirkung stärker ist",
      "B": "Östrogen plus Gestagen zum Endometriumschutz",
      "C": "Hormontherapie ist bei Hitzewallungen kontraindiziert",
      "D": "Gestagen als Monotherapie, weil es Wallungen besser lindert"
    },
    "answer": "B",
    "explanation": "Bei erhaltenem Uterus muss das Östrogen mit einem Gestagen kombiniert werden, sonst steigt das Endometriumkarzinomrisiko.",
    "id": 956
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine Schwangere in der 33. SSW hat starken Juckreiz an Handflächen und Fußsohlen ohne Hautausschlag, Gallensäuren 28 µmol/l. Was ist zu tun?",
    "options": {
      "A": "Antihistaminika als Monotherapie, Kontrolle der Transaminasen und Einleitung der Geburt am errechneten Termin",
      "B": "Sofortige Entbindung ohne Rücksicht auf die Gallensäurehöhe",
      "C": "Behandlung mit Ursodesoxycholsäure und engmaschige Überwachung, der Geburtstermin richtet sich nach der Höhe der Gallensäuren",
      "D": "Beobachtung ohne weitere Untersuchung"
    },
    "answer": "C",
    "explanation": "Eine Schwangerschaftscholestase erhöht das Risiko für Frühgeburt und Totgeburt, daher wird überwacht und je nach Wert früher entbunden.",
    "id": 957
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Unter der Geburt tastet die Hebamme nach dem Blasensprung eine pulsierende Schlinge in der Scheide, das CTG zeigt Bradykardie. Was ist die richtige Reaktion?",
    "options": {
      "A": "Abwarten und beobachten, ob die Bradykardie von selbst verschwindet nach der nächsten Wehe",
      "B": "Hochschieben des vorangehenden Teils, Knie-Ellenbogen-Lage, Notsectio",
      "C": "Nabelschnur in die Scheide zurückschieben und die Geburt spontan fortsetzen",
      "D": "Zangengeburt bei noch nicht ganz eröffnetem Muttermund"
    },
    "answer": "B",
    "explanation": "Ein Nabelschnurvorfall ist ein Notfall, die Entbindung muss so schnell wie möglich erfolgen.",
    "id": 958
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Wie viele Ultraschall-Screenings sind in der Schwangerenvorsorge nach den Mutterschafts-Richtlinien vorgesehen?",
    "options": {
      "A": "Zwei Untersuchungen, in der 12. und in der 32. SSW",
      "B": "Fünf Untersuchungen im Abstand von zwei Monaten",
      "C": "Eine Untersuchung in der 20. SSW bei unauffälligem Verlauf",
      "D": "Drei Untersuchungen, etwa im 1., 2. und 3. Trimenon"
    },
    "answer": "D",
    "explanation": "Die Richtlinien sehen drei Basis-Ultraschalluntersuchungen vor, weitere nur bei Indikation.",
    "id": 959
  },
  {
    "domain": "gynaekologie_geburtshilfe",
    "question": "Eine 24-jährige Patientin hat plötzlich einsetzende, einseitige Unterbauchschmerzen mit Übelkeit, im Ultraschall ein vergrößertes Ovar mit Zyste von 6 cm. Welche Konsequenz?",
    "options": {
      "A": "Beobachtung und Wiedervorstellung in zwei Wochen mit Sonokontrolle",
      "B": "Verdacht auf Adnexstieldrehung, Detorsion per Laparoskopie",
      "C": "Ovarektomie als Primärtherapie, um Rezidive zu verhindern",
      "D": "Antibiotika über fünf Tage und Verlaufskontrolle"
    },
    "answer": "B",
    "explanation": "Die Adnextorsion ist ein Notfall, möglichst wird das Ovar erhalten, auch wenn es dunkel erscheint.",
    "id": 960
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein 58-jähriger Mann bricht im Wartebereich zusammen, reagiert nicht und atmet nicht normal. Wie gehen Sie nach den ERC-Leitlinien vor?",
    "options": {
      "A": "Notruf absetzen, sofort Thoraxkompressionen mit 100 bis 120 pro Minute und 5 bis 6 cm Tiefe beginnen, Defibrillator holen lassen",
      "B": "Zuerst bis zu einer Minute den Puls an der Halsschlagader tasten und danach erst Kompressionen beginnen",
      "C": "Zuerst fünf Beatmungen geben und die Kompressionen nach dem Eintreffen des Rettungsdienstes beginnen",
      "D": "Den Patienten in stabile Seitenlage bringen und die Atmung nach zehn Minuten erneut beurteilen"
    },
    "answer": "A",
    "explanation": "Bei fehlender normaler Atmung beginnt die Wiederbelebung ohne Verzug mit Kompressionen und Notruf. Eine längere Pulssuche verzögert die Therapie, und die stabile Seitenlage ist bei Kreislaufstillstand falsch.",
    "id": 961
  },
  {
    "domain": "notfallmedizin",
    "question": "Welches Kompressions-Beatmungs-Verhältnis gilt bei der Reanimation Erwachsener mit Beatmung per Beutel und Maske?",
    "options": {
      "A": "15 Kompressionen zu 2 Beatmungen",
      "B": "5 Kompressionen zu 1 Beatmung",
      "C": "30 Kompressionen zu 2 Beatmungen",
      "D": "100 Kompressionen zu 10 Beatmungen"
    },
    "answer": "C",
    "explanation": "Beim Erwachsenen gilt 30 zu 2. Das Verhältnis 15 zu 2 gilt für Kinder durch zwei Helfer, und 3 zu 1 betrifft die Neugeborenenreanimation.",
    "id": 962
  },
  {
    "domain": "notfallmedizin",
    "question": "Im EKG zeigt sich bei einem reanimierten Patienten Kammerflimmern. Wann wird nach ERC-Algorithmus Adrenalin gegeben?",
    "options": {
      "A": "1 mg intravenös nach dem dritten Schock, danach alle 3 bis 5 Minuten",
      "B": "1 mg intravenös vor dem ersten Schock, um die Defibrillationsschwelle zu senken",
      "C": "5 mg intravenös nach dem ersten Schock, danach im Abstand von 10 Minuten",
      "D": "0,1 mg intravenös nach den Schocks zusammen mit Amiodaron"
    },
    "answer": "A",
    "explanation": "Bei schockbaren Rhythmen werden Adrenalin 1 mg und Amiodaron 300 mg nach dem dritten Schock gegeben, Adrenalin dann alle 3 bis 5 Minuten. Bei nicht schockbaren Rhythmen wird Adrenalin so früh wie möglich gegeben.",
    "id": 963
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Dosis Amiodaron wird nach dem dritten erfolglosen Schock bei Kammerflimmern empfohlen?",
    "options": {
      "A": "300 mg als intravenöse Bolusgabe, danach 150 mg nach dem fünften Schock",
      "B": "150 mg als intravenöse Bolusgabe, danach 300 mg nach dem fünften Schock",
      "C": "600 mg als intravenöse Bolusgabe, danach 300 mg nach dem fünften Schock",
      "D": "100 mg als intravenöse Bolusgabe, danach 100 mg nach dem fünften Schock"
    },
    "answer": "A",
    "explanation": "Amiodaron wird mit 300 mg nach dem dritten Schock und mit 150 mg nach dem fünften Schock dosiert. Die vertauschte Reihenfolge ist ein häufiger Fehler.",
    "id": 964
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine Patientin hat unter Reanimation Asystolie. Welche Maßnahme steht im Vordergrund?",
    "options": {
      "A": "Kompressionen, frühes Adrenalin und Suche nach reversiblen Ursachen",
      "B": "Eine Defibrillation mit höchster Energiestufe, bis ein Rhythmus erscheint",
      "C": "Eine Kardioversion mit synchronisierter Schockabgabe",
      "D": "Eine Gabe von Amiodaron als Bolus vor der ersten Kompressionsphase"
    },
    "answer": "A",
    "explanation": "Bei nicht schockbaren Rhythmen wie Asystolie ist eine Defibrillation nicht angezeigt. Wichtig sind Kompressionen, Adrenalin, Atemwegssicherung und die Behandlung reversibler Ursachen.",
    "id": 965
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche der folgenden Ursachen gehört zu den reversiblen Ursachen eines Kreislaufstillstands?",
    "options": {
      "A": "Aorteninsuffizienz",
      "B": "Mitralklappenprolaps",
      "C": "Vorhofseptumdefekt",
      "D": "Herzbeuteltamponade"
    },
    "answer": "D",
    "explanation": "Reversible Ursachen sind Hypoxie, Hypovolämie, Elektrolytstörung, Temperatur, Tamponade, Intoxikation, Thrombose und Spannungspneumothorax. Klappenvitien und Septumdefekte verursachen keinen unmittelbaren behandelbaren Arrest.",
    "id": 966
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine Patientin mit Kammerflimmern wird nach dem ersten Schock reanimiert. Wie wird nach der Schockabgabe vorgegangen?",
    "options": {
      "A": "Zuerst den Puls fünf Sekunden tasten, dann die Kompressionen wieder aufnehmen",
      "B": "Zuerst drei Schocks hintereinander ohne Kompressionen abgeben",
      "C": "Sofort 2 Minuten Kompressionen, dann Rhythmus beurteilen",
      "D": "Zuerst eine Minute abwarten, ob sich ein Spontankreislauf einstellt"
    },
    "answer": "C",
    "explanation": "Nach jedem Schock werden sofort wieder Kompressionen für zwei Minuten durchgeführt. Die Pause zwischen Kompression und Schock wird so kurz wie möglich gehalten.",
    "id": 967
  },
  {
    "domain": "notfallmedizin",
    "question": "Nach erfolgreicher Reanimation bleibt ein Patient komatös. Welche Maßnahme der Postreanimationsbehandlung ist empfohlen?",
    "options": {
      "A": "Fieber vermeiden und die Körpertemperatur aktiv kontrollieren, Koronarangiographie bei Verdacht auf ST-Hebungsinfarkt",
      "B": "Eine aktive Erwärmung auf 39 Grad Körpertemperatur, um die Hirndurchblutung und den Stoffwechsel zu steigern",
      "C": "Eine Hyperventilation mit niedrigem CO2, damit das Gehirnödem abnimmt",
      "D": "Eine hohe Sauerstoffgabe mit angestrebter Sättigung 100 Prozent über Tage"
    },
    "answer": "A",
    "explanation": "Nach Wiederherstellung des Kreislaufs wird Fieber vermieden und die Temperatur kontrolliert. Bei ST-Hebungen ist die Koronarangiographie dringlich. Hyperoxie und Hypokapnie schaden.",
    "id": 968
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein 28-jähriger Patient hat nach einem Wespenstich Urtikaria, Atemnot, Stridor und Blutdruck 70 zu 40. Welches ist die Erstmaßnahme?",
    "options": {
      "A": "Adrenalin 0,5 mg subkutan in den Oberarm",
      "B": "Adrenalin 0,5 mg intramuskulär in den Oberschenkel",
      "C": "Prednisolon 100 mg intravenös als alleinige Sofortmaßnahme",
      "D": "Clemastin intravenös und Beobachtung für zwei Stunden"
    },
    "answer": "B",
    "explanation": "Bei Anaphylaxie ist Adrenalin intramuskulär das Mittel der Wahl, in der Regel 0,3 bis 0,5 mg beim Erwachsenen. Glukokortikoide und Antihistaminika wirken zu langsam.",
    "id": 969
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie wird ein Patient mit Anaphylaxie und niedrigem Blutdruck gelagert?",
    "options": {
      "A": "Aufrecht sitzend mit hängenden Beinen unabhängig vom Blutdruck",
      "B": "In stabiler Seitenlage mit erhöhtem Oberkörper bei Hypotonie",
      "C": "Flach mit angehobenen Beinen, bei Atemnot halb sitzend",
      "D": "Bauchlage mit Kopf nach unten, um die Hirndurchblutung zu steigern"
    },
    "answer": "C",
    "explanation": "Bei Kreislaufschock hilft die Flachlagerung mit erhöhten Beinen. Bei Atemnot ist eine sitzende Haltung günstiger, und eine plötzliche Aufrichtung bei Schock kann zum Herzstillstand führen.",
    "id": 970
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Dosis Adrenalin intramuskulär wird bei einem Kind mit Anaphylaxie empfohlen?",
    "options": {
      "A": "0,01 mg pro Kilogramm Körpergewicht, höchstens 0,5 mg",
      "B": "0,1 mg pro Kilogramm Körpergewicht, höchstens 5 mg",
      "C": "1 mg pro Kind unabhängig von Alter und Gewicht",
      "D": "0,001 mg pro Kilogramm Körpergewicht, höchstens 0,05 mg"
    },
    "answer": "A",
    "explanation": "Die gewichtsbezogene Dosis beträgt 0,01 mg pro Kilogramm, maximal 0,5 mg. Eine Zehnerpotenz Abweichung führt zu Überdosierung oder Wirkungslosigkeit.",
    "id": 971
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient mit COPD ist luftnotleidend, die Pulsoxymetrie zeigt 78 Prozent. Welches Sauerstoffziel ist angemessen?",
    "options": {
      "A": "Eine Sättigung von 99 bis 100 Prozent",
      "B": "Eine Sättigung von 80 bis 84 Prozent",
      "C": "Eine Sättigung von 94 bis 98 Prozent",
      "D": "Eine Sättigung von 88 bis 92 Prozent"
    },
    "answer": "D",
    "explanation": "Bei COPD mit Risiko für hyperkapnisches Atemversagen ist der Zielbereich 88 bis 92 Prozent. Höhere Sauerstoffgabe kann das CO2 steigern.",
    "id": 972
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient hat Brustschmerz, im EKG ST-Hebungen in V2 bis V4. Das nächste PCI-Zentrum ist 60 Minuten entfernt. Was ist die Empfehlung?",
    "options": {
      "A": "Zuerst 24 Stunden beobachten und die Troponinwerte abwarten",
      "B": "Primär eine Lyse unabhängig von der Entfernung des PCI-Zentrums",
      "C": "Primäre PCI, wenn der Zeitraum von der Diagnose bis zum Drahtdurchtritt höchstens 120 Minuten beträgt",
      "D": "Eine elektive Koronarangiographie in der folgenden Woche nach Abklingen der Beschwerden"
    },
    "answer": "C",
    "explanation": "Beim STEMI ist die PCI innerhalb von 120 Minuten nach Diagnosestellung zu erreichen. Nur wenn dies nicht möglich ist, wird eine Fibrinolyse innerhalb von 10 Minuten nach Diagnose gegeben.",
    "id": 973
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient mit STEMI ist in einer Klinik ohne PCI-Möglichkeit, die Verlegung dauert 150 Minuten. Welche Maßnahme ist vorgesehen?",
    "options": {
      "A": "Abwarten bis zum Eintreffen im PCI-Zentrum ohne Therapie",
      "B": "Orale Gabe von Acetylsalicylsäure und Verlegung am nächsten Tag",
      "C": "Eine Gabe von Betablockern intravenös und Aufnahme auf die Normalstation",
      "D": "Fibrinolyse innerhalb von zehn Minuten, danach Verlegung"
    },
    "answer": "D",
    "explanation": "Wenn die primäre PCI nicht innerhalb von 120 Minuten möglich ist, wird die Fibrinolyse sofort begonnen. Danach folgt die Verlegung zur Angiographie.",
    "id": 974
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine 70-jährige Patientin hat plötzlich eine linksseitige Hemiparese und Aphasie, Symptombeginn vor 90 Minuten, Blutzucker 112 mg pro Deziliter. Was ist das Vorgehen?",
    "options": {
      "A": "Beobachtung für 24 Stunden auf der Station und Beginn einer Thrombozytenaggregationshemmung am Folgetag",
      "B": "Blutdrucksenkung auf unter 100 mmHg und Verlegung auf die Normalstation",
      "C": "Sofortige Bildgebung, bei Ausschluss einer Blutung intravenöse Thrombolyse und bei Gefäßverschluss Thrombektomie prüfen",
      "D": "Eine Lumbalpunktion zur Klärung der Ursache vor der Bildgebung"
    },
    "answer": "C",
    "explanation": "Beim akuten Schlaganfall zählt die Zeit. Nach Ausschluss einer Blutung ist die Lyse im 4,5-Stunden-Fenster möglich, bei großem Gefäßverschluss die Thrombektomie.",
    "id": 975
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine Patientin hat einen generalisierten tonisch-klonischen Anfall, der seit zehn Minuten andauert. Welches Medikament wird in der Frühphase des Status epilepticus bevorzugt?",
    "options": {
      "A": "Phenytoin als Bolus ohne vorherige Benzodiazepingabe",
      "B": "Haloperidol intravenös zur Beruhigung",
      "C": "Metoclopramid intravenös gegen die Begleitübelkeit",
      "D": "Ein Benzodiazepin, etwa Lorazepam intravenös"
    },
    "answer": "D",
    "explanation": "Bei Status epilepticus sind Benzodiazepine die erste Wahl. Danach folgen Antikonvulsiva wie Levetiracetam, Valproat oder Phenytoin. Haloperidol senkt die Krampfschwelle.",
    "id": 976
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient ist nach einem Sturz bewusstlos, GCS 7, mit Pupillenanisokorie. Was ist zuerst notwendig?",
    "options": {
      "A": "Hyperventilation mit niedrigem CO2 als Standardmaßnahme zur Senkung des Hirndrucks",
      "B": "Atemwegssicherung mit Intubation und Oberkörperhochlagerung um etwa 30 Grad, Normokapnie anstreben",
      "C": "Flachlagerung und Gabe von Glukokortikoiden zur Hirnödemprophylaxe",
      "D": "Abwarten und neurologische Kontrolle nach zwölf Stunden"
    },
    "answer": "B",
    "explanation": "Bei GCS unter neun ist eine Atemwegssicherung indiziert. Das Ziel ist Normokapnie, die Oberkörperhochlagerung senkt den Hirndruck. Glukokortikoide helfen beim Schädel-Hirn-Trauma nicht.",
    "id": 977
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie viele Punkte hat die Glasgow Coma Scale mindestens und höchstens?",
    "options": {
      "A": "Mindestens 0 und höchstens 15",
      "B": "Mindestens 3 und höchstens 20",
      "C": "Mindestens 1 und höchstens 10",
      "D": "Mindestens 3 und höchstens 15"
    },
    "answer": "D",
    "explanation": "Die Skala besteht aus Augenöffnen mit 4, verbaler Antwort mit 5 und motorischer Antwort mit 6 Punkten. Das Minimum beträgt deshalb 3, das Maximum 15.",
    "id": 978
  },
  {
    "domain": "notfallmedizin",
    "question": "Beim Polytrauma blutet ein Patient stark aus dem Oberschenkel. Welcher Schritt hat laut xABCDE-Schema Vorrang?",
    "options": {
      "A": "Zuerst die Wirbelsäule immobilisieren und dann Blutstillung",
      "B": "Zuerst einen venösen Zugang legen und Volumen geben",
      "C": "Die Blutung mit Druck oder Tourniquet stoppen",
      "D": "Zuerst die Pupillen prüfen und den GCS dokumentieren"
    },
    "answer": "C",
    "explanation": "Das x steht für kritische Blutung und wird vor Atemweg, Atmung und Kreislauf behandelt. Tourniquet oder Druckverband sind sofort einzusetzen.",
    "id": 979
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Gabe von Tranexamsäure ist beim Trauma mit Blutungsrisiko empfohlen?",
    "options": {
      "A": "1 g intravenös über 10 Minuten, möglichst innerhalb von drei Stunden nach dem Trauma",
      "B": "10 g intravenös als Bolus innerhalb von 24 Stunden nach dem Trauma",
      "C": "500 mg oral zweimal täglich über eine Woche",
      "D": "1 g intravenös erst nach Eintreffen im Schockraum und Laborkontrolle"
    },
    "answer": "A",
    "explanation": "Nach den CRASH-2-Daten wird Tranexamsäure früh gegeben, am besten in der ersten Stunde und spätestens nach drei Stunden. Die Standarddosis ist 1 g, gefolgt von einer weiteren Gabe über acht Stunden.",
    "id": 980
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein beatmeter Traumapatient wird zunehmend hypoxisch, der Blutdruck fällt, die Halsvenen sind gestaut, das Atemgeräusch rechts fehlt. Welche Maßnahme ist notwendig?",
    "options": {
      "A": "Eine Röntgenaufnahme abwarten und danach eine Drainage planen",
      "B": "Sofortige Entlastung durch Minithorakotomie",
      "C": "Eine Intubation mit höherem Beatmungsdruck",
      "D": "Eine Perikardpunktion unter Ultraschall"
    },
    "answer": "B",
    "explanation": "Der Spannungspneumothorax ist eine klinische Diagnose, die sofort entlastet wird. Bildgebung zu warten verzögert die Therapie, und höherer Druck verschlimmert den Zustand.",
    "id": 981
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einem Verbrennungspatienten mit 30 Prozent verbrannter Körperoberfläche wird die Parkland-Formel verwendet. Was beschreibt sie?",
    "options": {
      "A": "Flüssigkeitsbedarf von 10 ml pro kg und Prozent Körperoberfläche in einer Stunde",
      "B": "Flüssigkeitsbedarf von 1 ml pro kg und Prozent Körperoberfläche über 48 Stunden",
      "C": "Flüssigkeitsbedarf der ersten 24 Stunden von 4 ml pro kg und Prozent Körperoberfläche, davon die Hälfte in den ersten acht Stunden",
      "D": "Flüssigkeitsbedarf von 4 ml pro kg und Prozent Körperoberfläche, davon die Hälfte in den letzten acht Stunden"
    },
    "answer": "C",
    "explanation": "Die Parkland-Formel setzt 4 ml pro kg Körpergewicht und Prozent verbrannter Körperoberfläche an. Die Hälfte wird in den ersten acht Stunden ab dem Ereignis gegeben, der Rest in den folgenden 16 Stunden.",
    "id": 982
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie wird eine frische Verbrennung im Rahmen der Erstversorgung gekühlt?",
    "options": {
      "A": "Mit Eiswasser über 30 Minuten, um die Gewebetiefe zu begrenzen",
      "B": "Mit kühlem Leitungswasser von etwa 15 bis 20 Grad für 10 bis 20 Minuten",
      "C": "Mit Butter oder Öl, damit die Haut nicht austrocknet",
      "D": "Mit trockenen Verbänden ohne Kühlung"
    },
    "answer": "B",
    "explanation": "Kleinflächige Verbrennungen werden mit kühlem Leitungswasser gekühlt. Eis führt zu Unterkühlung und Gewebeschäden, und Fette sind kontraindiziert.",
    "id": 983
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient mit Verdacht auf Kohlenmonoxidvergiftung hat eine Pulsoxymetrie von 98 Prozent. Welche Aussage trifft zu?",
    "options": {
      "A": "Der Wert beweist normale Sauerstoffversorgung, eine Therapie ist nicht nötig.",
      "B": "Der Wert kann falsch hoch sein, hochdosierter Sauerstoff wird gegeben.",
      "C": "Der Wert ist falsch niedrig, deshalb wird die Sauerstoffgabe begrenzt.",
      "D": "Der Wert ist ohne Bedeutung, weil Kohlenmonoxid nicht an Hämoglobin bindet."
    },
    "answer": "B",
    "explanation": "Carboxyhämoglobin wird von der Pulsoxymetrie wie Oxyhämoglobin gelesen. Bei Verdacht wird daher hochdosiert Sauerstoff gegeben und CO-Hämoglobin gemessen.",
    "id": 984
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einem bewusstlosen Patienten mit stecknadelkopfgroßen Pupillen und Atemdepression wird eine Opioidintoxikation vermutet. Welches Antidot ist vorgesehen?",
    "options": {
      "A": "Flumazenil in hoher Dosis ohne Titration",
      "B": "Atropin als Dauerinfusion über mehrere Stunden",
      "C": "Physostigmin intravenös als Standardantidot bei Atemdepression",
      "D": "Naloxon, titriert bis zur Atmung"
    },
    "answer": "D",
    "explanation": "Naloxon antagonisiert Opioide. Es wird titriert, um ein akutes Entzugssyndrom zu vermeiden. Flumazenil wirkt auf Benzodiazepine, Atropin bei Organophosphaten.",
    "id": 985
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine junge Frau hat vor vier Stunden 20 g Paracetamol eingenommen. Was ist indiziert?",
    "options": {
      "A": "Aktivkohle allein, weil nach vier Stunden kein Antidot mehr hilft",
      "B": "Flumazenil, weil Paracetamol auf Benzodiazepinrezeptoren wirkt",
      "C": "Acetylcystein intravenös nach Spiegel und Nomogramm",
      "D": "Eine Magenspülung als Standardverfahren"
    },
    "answer": "C",
    "explanation": "Acetylcystein verhindert die Leberschädigung und ist das Antidot bei Paracetamolvergiftung. Der Beginn richtet sich nach Zeitpunkt und Spiegel.",
    "id": 986
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Maßnahme ist bei einer oralen Vergiftung mit einer mit Aktivkohle bindbaren Substanz in der ersten Stunde grundsätzlich sinnvoll?",
    "options": {
      "A": "Aktivkohle bei erhaltenen Schutzreflexen",
      "B": "Induziertes Erbrechen mit Salzwasser bei Ingestionen",
      "C": "Gabe von Milch zur Verdünnung bei Säureverätzung",
      "D": "Gabe von Laxantien als Standard bei Vergiftungen"
    },
    "answer": "A",
    "explanation": "Aktivkohle kann bei geeigneten Substanzen und erhaltenen Schutzreflexen die Aufnahme senken. Erbrechen auslösen und Milchgabe bei Verätzung sind nicht empfohlen.",
    "id": 987
  },
  {
    "domain": "notfallmedizin",
    "question": "Welches Antidot wird bei einer Cyanidvergiftung, etwa durch Rauchgas, eingesetzt?",
    "options": {
      "A": "Methylenblau",
      "B": "Hydroxocobalamin",
      "C": "Fomepizol",
      "D": "Digitalis-Antitoxin"
    },
    "answer": "B",
    "explanation": "Hydroxocobalamin bindet Cyanid. Methylenblau wirkt bei Methämoglobinämie, Fomepizol bei Ethylenglykol und Methanol, Digitalis-Antitoxin bei Digoxinvergiftung.",
    "id": 988
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient nach Beta-Blocker-Überdosis hat Bradykardie und Schock. Welche Therapie ist neben Atropin und Katecholaminen vorgesehen?",
    "options": {
      "A": "Naloxon intravenös",
      "B": "Glucagon intravenös",
      "C": "Acetylcystein intravenös",
      "D": "Vitamin K intravenös"
    },
    "answer": "B",
    "explanation": "Glucagon wirkt unabhängig vom Betarezeptor auf die Herzfrequenz und Kontraktilität. Es ist bei Beta-Blocker-Intoxikation eine etablierte Therapie.",
    "id": 989
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei der Sichtung im Massenanfall von Verletzten ist ein Patient mit lebensbedrohlicher, rasch behandelbarer Verletzung. Welche Sichtungskategorie erhält er?",
    "options": {
      "A": "Kategorie II, gelb, aufgeschobene Dringlichkeit",
      "B": "Kategorie I, rot, sofortige Behandlung",
      "C": "Kategorie III, grün, minderschwer verletzt",
      "D": "Kategorie IV, blau, abwartende Behandlung"
    },
    "answer": "B",
    "explanation": "Die Kategorie I steht für sofortige Behandlung bei Lebensgefahr. Gelb ist aufgeschobene Dringlichkeit, grün minderschwer verletzt und blau abwartende Behandlung.",
    "id": 990
  },
  {
    "domain": "notfallmedizin",
    "question": "Welches Verfahren wird in Deutschland bei der Vorsichtung im Massenanfall häufig angewendet?",
    "options": {
      "A": "Die Glasgow Coma Scale als alleiniges Kriterium",
      "B": "Das CRB-65-Schema",
      "C": "Die Wells-Kriterien",
      "D": "Der mSTaRT-Algorithmus"
    },
    "answer": "D",
    "explanation": "Der mSTaRT-Algorithmus ist ein Vorsichtungsverfahren. GCS ist ein Bewusstseinsscore, CRB-65 betrifft die Pneumonie und die Wells-Kriterien die Thrombosewahrscheinlichkeit.",
    "id": 991
  },
  {
    "domain": "notfallmedizin",
    "question": "In der Notaufnahme wird nach dem Manchester-Triage-System ein Patient der Kategorie orange eingestuft. Welche maximale Wartezeit bis zum ärztlichen Kontakt ist vorgesehen?",
    "options": {
      "A": "Sofort ohne Wartezeit",
      "B": "10 Minuten",
      "C": "60 Minuten",
      "D": "120 Minuten"
    },
    "answer": "B",
    "explanation": "Rot bedeutet sofortige Behandlung, orange sehr dringend mit zehn Minuten Zielzeit. Gelb steht für dringend und grün für normal.",
    "id": 992
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Sicherheitsmaßnahme zur Kontrolle der Tubuslage nach Intubation ist am zuverlässigsten?",
    "options": {
      "A": "Die Auskultation des Magens allein",
      "B": "Die Beobachtung der Thoraxexkursion allein",
      "C": "Die Pulsoxymetrie als alleiniger Nachweis",
      "D": "Die Kapnographie mit Kurve"
    },
    "answer": "D",
    "explanation": "Eine kontinuierliche Kapnographiekurve belegt die Lage im Atemweg. Auskultation und Thoraxbewegung sind unsicher, die Pulsoxymetrie reagiert verzögert.",
    "id": 993
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Rettungsteam findet einen unterkühlten Patienten mit Körperkerntemperatur 26 Grad ohne Lebenszeichen. Welche Aussage gilt?",
    "options": {
      "A": "Die Reanimation wird sofort abgebrochen, weil die Prognose aussichtslos ist",
      "B": "Die Reanimation erfolgt mit Atemspende, Kompressionen sind kontraindiziert",
      "C": "Die Reanimation wird fortgesetzt und eine Wiedererwärmung angestrebt, weil ohne Wiedererwärmung kein Tod festgestellt werden kann",
      "D": "Die Reanimation wird verschoben, bis der Patient in der Klinik zwei Stunden lang passiv aufgewärmt wurde"
    },
    "answer": "C",
    "explanation": "Bei schwerer Hypothermie kann ein Kreislaufstillstand durch die Kälte entstehen und ist reversibel. Kompressionen werden durchgeführt, die Wiedererwärmung gehört zur Therapie.",
    "id": 994
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Kind ertrinkt und wird nach Rettung nicht atmend gefunden. Wie beginnt die Reanimation?",
    "options": {
      "A": "Mit 30 Kompressionen und anschließenden 2 Beatmungen wie beim Erwachsenen",
      "B": "Mit Kompressionen allein ohne Beatmung bis zur Klinik",
      "C": "Mit Entleerung der Lunge durch Bauchstöße bis kein Wasser mehr kommt",
      "D": "Mit fünf initialen Beatmungen, danach 15 Kompressionen zu 2 Beatmungen"
    },
    "answer": "D",
    "explanation": "Beim Ertrinken steht die Hypoxie im Vordergrund. Die Reanimation beginnt deshalb mit fünf Beatmungen, anschließend wird im Verhältnis 15 zu 2 fortgefahren.",
    "id": 995
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie wird ein Neugeborenes reanimiert, wenn trotz Beatmung die Herzfrequenz unter 60 pro Minute bleibt?",
    "options": {
      "A": "Thoraxkompressionen und Beatmung im Verhältnis 3 zu 1",
      "B": "Thoraxkompressionen und Beatmung im Verhältnis 30 zu 2",
      "C": "Kompressionen mit 100 pro Minute ohne Beatmung",
      "D": "Beatmung ohne Kompressionen bis zum Eintreffen des Neonatologen"
    },
    "answer": "A",
    "explanation": "Bei Neugeborenen steht die Atmung im Vordergrund. Bleibt die Herzfrequenz unter 60, beginnt man mit Kompressionen im Verhältnis drei zu eins zur Beatmung.",
    "id": 996
  },
  {
    "domain": "notfallmedizin",
    "question": "Darf ein Arzt, der zufällig an einem Unfallort vorbeikommt, die Hilfe verweigern, wenn er privat unterwegs ist?",
    "options": {
      "A": "Nein, bei Unglücksfällen besteht eine Hilfeleistungspflicht.",
      "B": "Ja, im Privatleben besteht keine Hilfeleistungspflicht für Ärzte.",
      "C": "Ja, wenn er die Haftpflichtversicherung nicht dabei hat.",
      "D": "Nein, aber er muss helfen, wenn er einen Notarztausweis besitzt."
    },
    "answer": "A",
    "explanation": "Die unterlassene Hilfeleistung ist strafbar und gilt für jeden. Ärzte müssen im Rahmen des Zumutbaren helfen, auch außerhalb ihres Dienstes.",
    "id": 997
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein bewusstloser Patient ohne Angehörige benötigt eine lebensrettende Maßnahme. Wie ist die rechtliche Grundlage?",
    "options": {
      "A": "Eine Einwilligung durch den Arbeitgeber des Patienten",
      "B": "Eine Genehmigung durch die Ärztekammer vor Beginn der Maßnahme im Einzelfall",
      "C": "Die Zustimmung des Rettungsdienstleiters per Funk",
      "D": "Die mutmaßliche Einwilligung, wenn der Patient im Zweifel zugestimmt hätte"
    },
    "answer": "D",
    "explanation": "Bei Bewusstlosigkeit und Lebensgefahr gilt die mutmaßliche Einwilligung. Eine Zustimmung Dritter ohne Vertretungsbefugnis ersetzt sie nicht.",
    "id": 998
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Zeichen gehören zu den sicheren Todeszeichen?",
    "options": {
      "A": "Fehlender Puls, weite Pupillen und niedrige Hauttemperatur",
      "B": "Fehlende Atmung und fehlende Reaktion auf Schmerzreize",
      "C": "Totenflecke, Totenstarre, Fäulnis und mit dem Leben nicht vereinbare Verletzungen",
      "D": "Asystolie im EKG und fehlende Pupillenreaktion nach zehn Minuten Beobachtung"
    },
    "answer": "C",
    "explanation": "Sichere Todeszeichen sind Totenflecke, Totenstarre, Fäulnis und mit dem Leben nicht vereinbare Verletzungen. Kreislaufstillstand, weite Pupillen und Asystolie sind unsichere Zeichen.",
    "id": 999
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient mit Lungenembolie und Hypotonie von 70 zu 40 mmHg wird in der Notaufnahme aufgenommen. Welche Therapie ist bei hämodynamischer Instabilität empfohlen?",
    "options": {
      "A": "Alleinige Gabe von niedermolekularem Heparin ohne weitere Maßnahmen",
      "B": "Systemische Thrombolyse, sofern keine Kontraindikation besteht",
      "C": "Orale Antikoagulation mit Entlassung nach der Blutdruckmessung",
      "D": "Gabe von Betablockern zur Senkung der Herzfrequenz"
    },
    "answer": "B",
    "explanation": "Bei Lungenembolie mit Schock gilt systemische Lyse als Therapie der Wahl, bei Kontraindikationen kommen Katheterverfahren oder Operation in Betracht.",
    "id": 1000
  }
];
