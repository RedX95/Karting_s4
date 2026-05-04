insert into karts(title, kart_type_id, price, max_speed, min_age, description, accent, image_url) values
('Junior Racer', 'junior', 500, '25 км/ч', 7, 'Детский карт для начинающих гонщиков. Безопасный и управляемый.', '#ff6b6b', 'http://127.0.0.1:3001/images/kart1.jpg'),
('Mini Kart', 'junior', 600, '30 км/ч', 8, 'Компактный карт для детей. Лёгкое управление.', '#4ecdc4', 'http://127.0.0.1:3001/images/kart2.jpg'),
('Speedster 200', 'adult', 800, '45 км/ч', 14, 'Классический взрослый карт. Отличная манёвренность.', '#45b7d1', 'http://127.0.0.1:3001/images/kart3.jpg'),
('Thunder GT', 'adult', 1000, '55 км/ч', 16, 'Мощный взрослый карт для опытных водителей.', '#96ceb4', 'http://127.0.0.1:3001/images/kart4.jpg'),
('Formula Junior', 'racing', 1200, '60 км/ч', 14, 'Гоночный карт в стиле Формулы-1. Максимальная скорость!', '#ffeaa7', 'http://127.0.0.1:3001/images/kart5.jpg'),
('Pro Racer X', 'racing', 1500, '70 км/ч', 16, 'Профессиональный гоночный карт. Для чемпионатов.', '#dfe6e9', 'http://127.0.0.1:3001/images/kart6.jpg'),
('Eco Kart 1', 'electric', 700, '35 км/ч', 10, 'Электрический карт. Тихий и экологичный.', '#a29bfe', 'http://127.0.0.1:3001/images/kart7.jpg'),
('Eco Speed', 'electric', 900, '50 км/ч', 14, 'Мощный электрокарт. Мгновенный разгон.', '#fd79a8', 'http://127.0.0.1:3001/images/kart8.jpg')
on conflict (id) do update set title = excluded.title, kart_type_id = excluded.kart_type_id, price = excluded.price,
max_speed = excluded.max_speed, min_age = excluded.min_age, description = excluded.description,
accent = excluded.accent, image_url = excluded.image_url;