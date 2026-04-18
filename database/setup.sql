-- Disable foreign key checks to allow dropping tables in any order
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS merchants;
DROP TABLE IF EXISTS menu_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart;

SET FOREIGN_KEY_CHECKS = 1;

-- Create Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Merchants Table
CREATE TABLE merchants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    address VARCHAR(50),
    phone_number VARCHAR(20)
    );

-- Create Menu Items Table
CREATE TABLE menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    merchant_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (merchant_id) REFERENCES merchants(id)
);

-- Create Orders Table
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Create Cart Table
CREATE TABLE cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);

-- Insert Sample User
INSERT INTO users (username, password_hash) VALUES
('foodie', '$2b$10$0aeD');

-- Insert Merchants
INSERT INTO merchants (name, address, phone_number) VALUES
('Pizza Hut Noord', 'Wilhelminastraat 62', '424444'),
('Burger King Kerkplein', 'Kerkplein', '520982'),
('Overdoughsed Baked Goods Noord', 'Atlasstraat 40', '8701792'),
('The Coffee Box Noord', 'Wilhelminastraat 66-68', '453103/456536');

-- Insert Menu Items (Using JSON format for tags: '["Tag1", "Tag2"]')
INSERT INTO menu_items (merchant_id, name, description, price) VALUES
(1, 'Shawarma Pizza (Small)', 'Shawarma Chicken, Garlic Mayo Sauce, Veggies and Mozzarella Cheese.', 345.00),
(1, 'Hot Honey Pepperoni (Small)', 'A unique flavor twist that combines the sweetness of honey with a spicy kick, layered over an iconic crust and cheese.', 345.00),
(1, 'BBQ Chicken (Small)', 'Chicken, BBQ Sauce and Mozzarella Cheese.', 345.00),
(1, 'Supreme Pizza (Small)', 'Pepperoni, Onions, Green Peppers, Mushrooms, Mozzarella Cheese.', 345.00);

INSERT INTO menu_items (merchant_id, name, description, price) VALUES
(2, 'Whopper', 'De Whopper wordt samengesteld uit een geroosterd sesambroodje, Flame-Grilled Beef, verse tomaten, knapperige sla, romige mayonaise, ketchup, augurken en uitjes.', 295.00),
(2, 'Double Stacker', 'De Double Stacker is voorzien van een Flame-Grilled Beef patty, gegarneerd met kalkoen bacon, gesmolten kaas en onze special stacker saus allemaal op geroosterd sesambroodje.', 260.00),
(2, 'Chicken Nuggets (6pc)', 'Goudgeel krokant van buiten met malse kipfilet van binnen. De Chicken Nuggets zijn verkrijgbaar in porties en kunnen gegeten worden met een kruidige dipsaus.', 145.00),
(2, 'Crispy Chicken Sandwich', 'Knapperig van buiten, zacht van binnen. De Crispy Chicken heeft alles wat je  van een kipburger mag verwachten. Overheerlijke kip in een licht pittig krokant laagje, verse sla en mayonaise op een heerlijk broodje.', 155.00);

INSERT INTO menu_items (merchant_id, name, description, price) VALUES
(3, 'Classic Chocolate Chip', 'The timeless favorite that started it all! Rich, buttery dough packed with premium Belgian chocolate chips, baked to a golden brown. Every bite is a nostalgic journey of melt-in-your-mouth goodness.', 200.00),
(3, 'Double Chocolate Chip', 'Double the chocolate, double the fun! Rich cocoa-infused dough packed with Belgian chocolate chips for an indulgent, deep chocolatey experience in every bite.', 200.00),
(3, 'Double Chocolate Brownies (1pc)', 'Chocolate brownie with semi-sweet Belgian chocolate chips and chocolate drizzle.', 200.00);

INSERT INTO menu_items (merchant_id, name, description, price) VALUES
(4, 'Chicken Shawarma Pita Pocket', 'Warm pita stuffed with spiced shawarma, fresh veggies and a creamy garlic sauce; Choose between normal and spicy.', 275.00),
(4, 'Classic Club Sandwich', 'Our famous club with turkey bacon, chicken ham, cheese, tomato, cucumber and lettuce served with fries', 462.00);

