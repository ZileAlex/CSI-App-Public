insert into role (name, sort_order) values
    ('Developer', 1),
    ('Tester', 2),
    ('Automation QA', 3);

insert into card_set (name) values ('Fibonacci');

insert into card_value (card_set_id, value, numeric_weight, sort_order)
select id, v.value, v.weight, v.ord
from card_set,
     (values
         ('0', 0.0, 1),
         ('1', 1.0, 2),
         ('2', 2.0, 3),
         ('3', 3.0, 4),
         ('5', 5.0, 5),
         ('8', 8.0, 6),
         ('13', 13.0, 7),
         ('21', 21.0, 8),
         ('34', 34.0, 9),
         ('55', 55.0, 10),
         ('89', 89.0, 11),
         ('?', null, 12),
         ('☕', null, 13)
     ) as v(value, weight, ord)
where card_set.name = 'Fibonacci';
