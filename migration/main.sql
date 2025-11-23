CREATE TABLE IF NOT EXISTS warehouses (
    id serial PRIMARY KEY,
    name text NOT NULL,
    created_at timestamp NOT NULL,
    updated_at timestamp NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
    id serial PRIMARY KEY,
    name text NOT NULL,
    sku text NOT NULL UNIQUE,
    created_at timestamp NOT NULL,
    updated_at timestamp NOT NULL
);

CREATE TABLE IF NOT EXISTS stocks (
    warehouse_id int REFERENCES warehouses (id),
    product_id int REFERENCES products (id),
    quantity int NOT NULL,
    created_at timestamp NOT NULL,
    updated_at timestamp NOT NULL,
    PRIMARY KEY (warehouse_id, product_id)
);

CREATE TABLE IF NOT EXISTS purchase_request (
    id serial PRIMARY KEY,
    reference text NOT NULL UNIQUE,
    warehouse_id int REFERENCES warehouses (id),
    status smallint NOT NULL,
    created_at timestamp NOT NULL,
    updated_at timestamp NOT NULL
);

CREATE TABLE IF NOT EXISTS purchase_request_item (
    id serial,
    purchase_request_id int REFERENCES purchase_request (id),
    product_id int REFERENCES products (id),
    quantity int NOT NULL,
    created_at timestamp NOT NULL,
    updated_at timestamp NOT NULL,
    PRIMARY KEY (id, purchase_request_id)
);
