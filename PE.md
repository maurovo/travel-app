# Permanente evaluatie

**Vul hieronder verder aan zoals beschreven in de [projectopgave](https://javascript.pit-graduaten.be/evaluatie/mobile/pe.html).**

## Scherm 1: Loginpagina

![img.png](img.png)

## Scherm 2: Homepagina (Mijn reizen)

Mockup:

![alt text](image-1.png)

Final build:

![img_1.png](img_1.png)


Op de Homepagina kunnen gebruikers navigeren tussen 3 opties:

- Een nieuwe reis starten: Hiermee kan de gebruiker een nieuwe reis plannen door bestemmingen toe te voegen. Dit leidt naar het scherm waar gebruikers bestemmingen kunnen selecteren.

- Eerdere reizen bekijken:
Via deze knop kan de gebruiker een overzicht van eerdere geplande reizen bekijken. Dit scherm toont een lijst van opgeslagen reizen met details zoals bestemmingen, datums en eventuele notities.

- Instellingen:
Via deze knop kunnen gebruikers hun voorkeuren aanpassen, zoals notificaties en accountinstellingen.

## Scherm 3: Bestemmingenpagina (Ontdekken)

Mockup:

![alt text](image.png)

Final build:

![img_2.png](img_2.png)

Op de Bestemmingenpagina kunnen gebruikers bestemmingen toevoegen aan hun reis. De belangrijkste onderdelen van dit scherm zijn:

- Lijst van bestemmingen: 
Een lijst van populaire bestemmingen wordt weergegeven met een afbeelding, naam en korte beschrijving.

- Zoeken en filteren: Gebruikers kunnen zoeken naar specifieke bestemmingen en filteren op basis van voorkeuren (bijv. op land of type vakantie).

- Selectie van bestemmingen: De gebruiker kan op een bestemming klikken om meer informatie te zien en deze toe te voegen aan hun reisplan.

## Scherm 4: Reisoverzicht (Reis details plannen en aanpassen)

Plannen:

![img_3.png](img_3.png)

Aanpassen:

![img_6.png](img_6.png)

Op het Reisoverzicht-scherm kunnen gebruikers hun geplande reis inzien en aanpassen. Dit scherm bevat:

Reisgegevens: 
- Een overzicht van de geselecteerde bestemmingen, inclusief datums, accommodatie-informatie, en notities.

Bewerkingen: 
- Gebruikers kunnen bestemmingen toevoegen, verwijderen of aanpassen, bijvoorbeeld door de reisdata te wijzigen.

- Opslaan van reisplan: Er is een optie om het reisplan op te slaan in de cloud of lokaal voor toekomstige referentie.

## Scherm 5: Instellingenpagina

![img_5.png](img_5.png)

Op de Instellingenpagina kunnen gebruikers hun voorkeuren en accountinstellingen aanpassen. De belangrijkste functionaliteiten zijn:

- Gebruikersaccount: Gebruikers kunnen hun inloggegevens wijzigen, bijvoorbeeld hun naam of wachtwoord.

- Notificaties: Gebruikers kunnen notificaties in- of uitschakelen voor herinneringen of updates over hun reis.

- Feedback en ondersteuning: Er is een sectie waar gebruikers vragen kunnen stellen of feedback kunnen geven over de app.

## Native modules

**Geolocatie**: In de app wordt de geolocatie gebruikt om gebruikers te helpen bij het vinden van bestemmingen in de buurt of hun reisroute te plannen. Dit is een native module die toegang heeft tot de locatiegegevens van de gebruiker (via de GPS-functionaliteit van hun apparaat). Hiermee kunnen we bijvoorbeeld suggesties doen voor de dichtstbijzijnde hotels of restaurants op basis van hun huidige locatie.

**Camera**: De camera-module wordt gebruikt om foto's van bestemmingen te maken of gebruikers in staat te stellen hun documenten of tickets te scannen. Dit biedt een extra laag van functionaliteit door het gebruik van de hardwarecapaciteit van het apparaat.

## Online services

**Firebase**: Voor de cloudopslag van gebruikersgegevens gebruik ik Firebase. Dit biedt een eenvoudige manier om gegevens van de gebruiker, zoals opgeslagen reizen, in de cloud op te slaan. Firebase biedt ook real-time synchronisatie, zodat de gegevens van de gebruiker direct beschikbaar zijn op meerdere apparaten. Firebase Authentication wordt gebruikt voor het beheren van gebruikersaccounts, zodat gebruikers hun reisgegevens veilig kunnen opslaan en synchroniseren.

## Gestures & animaties

**Gesture**: In de app wordt een swipe gesture gebruikt om snel door een lijst van bestemmingen te bladeren. Gebruikers kunnen een bestemming naar links vegen om extra opties te zien (bijv. "Verwijderen" of "Toevoegen aan favorieten").

**Animatie**: Een fade-in animatie wordt gebruikt wanneer een nieuwe bestemming aan de reis wordt toegevoegd. Dit zorgt voor een vloeiende overgang die het gebruikersgemak verbetert en een visueel aantrekkelijke ervaring biedt. Ook zijn er animaties wanneer de gebruiker van scherm wisselt, bijvoorbeeld een sliding transition.

# Feedback

Het topic vind ik zeker al goed. Hier kan je wel wat mee, enkel mag de uitvoering nog wat concreter. 

Vergeet niet dat de meeste pagina's dynamisch moeten zijn. Hoe combineer je dit met firebase of gebruik je een andere API voor de bestemmingen bv.? 

Je zegt Geolocatie en Camera te gebruiken bij native modules, maar die zie ik niet terugkomen in de schermen. 
Geolocatie is ook niet altijd even simpel, dus voorzie hier een plan B indien die niet werkt zoals je in gedachten hebt. 
Probeer vooral niet vast te lopen op bepaalde functionaliteiten.

De basis vereisten worden wel vermeld, maar zijn voor mij niet altijd duidelijk waar dat ze geïmplementeerd gaan worden. 
Voorzie daarom bij je final upload ook een overzichtje van de functionaliteiten. 
Succes! 


