1. payer generate ticket
2. add relevant payers
3. choose payment amount for each payers
4. share ticket link to payer
5. payer can confirm payment when they complete their payment
6. once all payer complete their payment, then ticket is closed


Entities:

- User:
    - Name
    - Ticket history

- Ticket:
    - Owner:
    - Amount:
    - Balance:
    - Payee data [{
        name:
        amount:
        balance: 
    }]
    - Status: open/close


Event: Group of tickets

    Ticket 1: Payer E
        - Payee A
        - Payee B
        - Payee C

    Ticket 2: Payer A
        - Payee D
        - Payee E
        - Payee F

    Ticket 3: Payer E
        - Payee A
        - Payee D



Ticket 1: E +500
    - A   
    - B
    - C
    - [A: 100, B: 100, C: 100, D: 0, E: 200, F: 0]

Ticket 2: A +400
    - D
    - E
    - F
    - [A: 100, B: 0, C: 0, D: 100, E: 100, F: 100]

Ticket 3: E +800
    - A
    - D
    - [A: 100, D: 300, E: 400]



Ideal:
    - A: 100 + 100 + 100 = 300
    - B: 100 + 0 + 0 = 100
    - C: 100 + 0 + 0 = 100
    - D: 0 + 100 + 300 = 400
    - E: 200 + 100 + 400 = 700
    - F: 0 + 100 + 0 = 100

Actual:
    - A: 0 + 400 + 0 = 400
    - B: 0
    - C: 0
    - D: 0
    - E: 500 + 0 + 800 = 1300
    - F: 0

Balance (Actual - Ideal)
    - A: 400 - 300: 100
    - B: 0 - 100 = -100
    - C: 0 - 100 = -100
    - D: 0 - 400 = -400
    - E: 1300 - 700 = 600
    - F: 0 - 100 = -100


A: 100
B: -100
C: -100
D: -400
E: 600
F: -100



B: 
-> 50 A
-> 50 E

C: 
-> 50 A
-> 50 E

D: -> 400 E

F: -> 100 E




[Product design](PRODUCT-DESIGN.md) -> Entity design -> Function/Non-Functional -> API -> High level design -> Optimize -> ...



Functional:
- 

Non-functional:
- 


API:
    / POST: Create Ticket

    / POST: Create Event

    / POST: Payee mark payment

    / GET: Get ticket/event history



HLD:
    user -> service -> database