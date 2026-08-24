insert into office (name, sort_order, aspect_width, aspect_height)
values
    ('330', 1, 3, 4),
    ('311', 2, 4, 3);

insert into desk (office_id, code, x, y, width, height, permanent_owner_name)
select id, v.code, v.x, v.y, v.width, v.height, v.owner
from office,
     (values
         ('1', 5.00, 85.00, 15.00, 8.00, 'Name'),
         ('2', 30.00, 85.00, 15.00, 8.00, 'Name'),
         ('3', 55.00, 85.00, 15.00, 8.00, 'Name'),
         ('4', 15.00, 25.00, 10.00, 12.50, 'Name'),
         ('5', 15.00, 37.50, 10.00, 12.50, 'Name'),
         ('6', 15.00, 50.00, 10.00, 12.50, null),
         ('7', 15.00, 62.50, 10.00, 12.50, null),
         ('8', 25.00, 25.00, 10.00, 12.50, 'Name'),
         ('9', 25.00, 37.50, 10.00, 12.50, 'Name'),
         ('10', 25.00, 50.00, 10.00, 15.00, null),
         ('11', 55.00, 48.00, 20.00, 7.00, 'Name'),
         ('12', 55.00, 55.00, 20.00, 7.00, null)
     ) as v(code, x, y, width, height, owner)
where office.name = '330';

insert into office_layout_element (office_id, type, x, y, width, height, label, rotation)
select id, v.type, v.x, v.y, v.width, v.height, v.label, v.rotation
from office,
     (values
         ('SHELF', 5.00, 5.00, 50.00, 10.00, null, 0.00),
         ('WALL', 55.00, 5.00, 40.00, 10.00, null, 0.00),
         ('SHELF', 55.00, 15.00, 30.00, 5.00, null, 0.00),
         ('WARDROBE', 90.00, 15.00, 5.00, 10.00, null, 0.00),
         ('SHELF', 25.00, 65.00, 10.00, 10.00, null, 0.00),
         ('WINDOW', 0.00, 50.00, 5.00, 30.00, null, 0.00),
         ('DOOR', 95.00, 70.00, 5.00, 10.00, null, 0.00),
         ('COOLER', 90.00, 90.00, 5.00, 5.00, null, 0.00),
         ('SOFA', 75.00, 90.00, 15.00, 5.00, null, 0.00),
         ('CASH', 90.00, 30.00, 5.00, 5.00, null, 0.00),
         ('CASH', 90.00, 40.00, 5.00, 5.00, null, 0.00),
         ('CASH', 90.00, 50.00, 5.00, 5.00, null, 0.00),
         ('CASH', 90.00, 60.00, 5.00, 5.00, null, 0.00)
     ) as v(type, x, y, width, height, label, rotation)
where office.name = '330';

insert into desk (office_id, code, x, y, width, height, permanent_owner_name)
select id, v.code, v.x, v.y, v.width, v.height, v.owner
from office,
     (values
         ('1', 20.00, 43.00, 20.00, 10.00, null),
         ('2', 20.00, 53.00, 20.00, 10.00, null),
         ('3', 40.00, 43.00, 20.00, 10.00, null),
         ('4', 40.00, 53.00, 20.00, 10.00, null),
         ('5', 60.00, 43.00, 10.00, 20.00, null),
         ('6', 25.00, 20.00, 20.00, 10.00, null),
         ('7', 60.00, 20.00, 20.00, 10.00, 'Namen'),
         ('8', 25.00, 80.00, 20.00, 10.00, 'Name'),
         ('9', 60.00, 80.00, 20.00, 10.00, null)
     ) as v(code, x, y, width, height, owner)
where office.name = '311';

insert into office_layout_element (office_id, type, x, y, width, height, label, rotation)
select id, v.type, v.x, v.y, v.width, v.height, v.label, v.rotation
from office,
     (values
         ('SHELF', 5.00, 5.00, 30.00, 10.00, null, 0.00),
         ('SHELF', 85.00, 75.00, 10.00, 20.00, null, 0.00),
         ('COOLER', 11.00, 68.00, 5.00, 5.00, null, 0.00),
         ('DOOR', 0.00, 75.00, 5.00, 10.00, null, 0.00),
         ('WINDOW', 95.00, 30.00, 5.00, 40.00, null, 0.00),
         ('BLACKBOARD', 5.00, 38.00, 5.00, 30.00, null, 0.00),
         ('SOFA', 7.00, 88.00, 13.00, 7.00, null, 0.00)
     ) as v(type, x, y, width, height, label, rotation)
where office.name = '311';
