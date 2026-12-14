\# Progettazione API Biblioteca



\## Tabella degli Endpoint



| Metodo | Endpoint | Descrizione | Codici di stato previsti |

| :--- | :--- | :--- | :--- |

| GET | `/libri` | Elenco di tutti i libri (supporta filtro opzionale `?autore=`) | 200 |

| GET | `/libri/:id` | Dettaglio di un singolo libro tramite ID | 200, 404 |

| POST | `/libri` | Crea un nuovo libro nel catalogo | 201, 400 |

| PUT | `/libri/:id` | Sostituisce integralmente un libro esistente | 200, 400, 404 |

| PATCH | `/libri/:id` | Aggiorna parzialmente i campi di un libro | 200, 400, 404 |

| DELETE | `/libri/:id` | Elimina un libro dal catalogo | 204, 404 |



\## Risposte alle domande guida



\* \*\*Perché gli endpoint usano sostantivi al plurale e non verbi?\*\*

&#x20; In un'architettura RESTful, gli URL identificano le \*risorse\* (es. la collezione `/libri`), non le azioni. L'azione da eseguire sulla risorsa è già espressa dal metodo HTTP utilizzato (`GET` per leggere, `POST` per creare, `PUT`/`PATCH` per aggiornare, `DELETE` per eliminare), rendendo ridondante l'uso di verbi nell'URI.

\* \*\*Perché la richiesta è stateless? Cosa implica?\*\*

&#x20; \*Stateless\* (senza stato) significa che il server non conserva alcuna memoria delle richieste precedenti effettuate dal client. Ciò implica che ogni singola richiesta HTTP deve essere autosufficiente e contenere tutte le informazioni necessarie affinché il server possa comprenderla ed elaborarla correttamente.

\* \*\*Qual è la differenza tra PUT e PATCH?\*\*

&#x20; `PUT` sostituisce l'intera risorsa esistente con quella nuova inviata nel body (richiede quindi di inviare tutti i campi obbligatori). `PATCH`, invece, applica una modifica parziale, aggiornando solo i campi effettivamente presenti nel body e lasciando invariati gli altri.

