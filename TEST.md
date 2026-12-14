\# Report Test Manuali API



| # | Richiesta | Atteso | Ottenuto | Esito |

| :--- | :--- | :--- | :--- | :--- |

| 1 | `GET /libri` | 200, array di 2 libri | 200, array JSON con i 2 libri iniziali | OK |

| 2 | `GET /libri?autore=Eco` | 200, array filtrato con 1 libro | 200, array JSON con "Il nome della rosa" | OK |

| 3 | `GET /libri/1` | 200, dettaglio del libro con id 1 | 200, oggetto JSON del libro 1 | OK |

| 4 | `GET /libri/999` | 404, errore libro non trovato | 404, `{"errore": "Libro non trovato"}` | OK |

| 5 | `POST /libri` (body valido) | 201, nuovo libro creato (id 3) | 201, oggetto creato + header `Location: /libri/3` | OK |

| 6 | `POST /libri` (`{"titolo":""}`) | 400, errore di validazione | 400, `{"errore": "Il campo 'titolo' deve essere una stringa non vuota."}` | OK |

| 7 | `PUT /libri/1` (body valido) | 200, libro integralmente sostituito | 200, oggetto JSON aggiornato | OK |

| 8 | `PUT /libri/1` (anno stringa `"abc"`) | 400, errore di validazione sull'anno | 400, messaggio di errore sull'anno | OK |

| 9 | `PATCH /libri/1` (`{"disponibile":true}`) | 200, aggiornato solo il campo inviato | 200, libro 1 con `disponibile: true` | OK |

| 10 | `DELETE /libri/2` | 204, risorsa eliminata senza body | 204 No Content | OK |

| 11 | `DELETE /libri/999` | 404, errore libro non trovato | 404, `{"errore": "Libro non trovato"}` | OK |

