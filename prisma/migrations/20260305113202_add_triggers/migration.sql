-- Trigger 1
CREATE TRIGGER check_stock
BEFORE INSERT ON orderitems
FOR EACH ROW
BEGIN
    DECLARE current_stock INT;

    SELECT stock INTO current_stock
    FROM inventory
    WHERE pid = NEW.pid;

    IF current_stock < NEW.qty THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Not enough stock';
    END IF;
END;

-- Trigger 2
CREATE TRIGGER reduce_stock
AFTER INSERT ON orderitems
FOR EACH ROW
BEGIN
    UPDATE inventory
    SET stock = stock - NEW.qty
    WHERE pid = NEW.pid;
END;

-- Trigger 3
CREATE TRIGGER log_inventory
AFTER UPDATE ON inventory
FOR EACH ROW
BEGIN
    INSERT INTO inventorylogs(pid, old_stock, new_stock)
    VALUES (OLD.pid, OLD.stock, NEW.stock);
END;