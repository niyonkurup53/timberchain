CREATE DATABASE IF NOT EXISTS timberchain CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE timberchain;

CREATE TABLE IF NOT EXISTS users (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(120) NOT NULL,
 email VARCHAR(190) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 role ENUM('admin','forest_owner','transporter','sawmill','viewer') NOT NULL DEFAULT 'admin',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS forests (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(160) NOT NULL,
 owner_name VARCHAR(160) NOT NULL,
 location VARCHAR(190) NOT NULL,
 permit_reference VARCHAR(120) NULL,
 area_hectares DECIMAL(12,2) NULL,
 created_by INT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_forest_user FOREIGN KEY(created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS timber_batches (
 id INT AUTO_INCREMENT PRIMARY KEY,
 batch_code VARCHAR(80) NOT NULL UNIQUE,
 forest_id INT NOT NULL,
 species VARCHAR(120) NOT NULL,
 quantity_m3 DECIMAL(12,3) NOT NULL,
 harvest_date DATE NULL,
 notes TEXT NULL,
 status VARCHAR(50) NOT NULL DEFAULT 'Registered',
 blockchain_tx VARCHAR(80) NULL,
 blockchain_status VARCHAR(40) NULL,
 created_by INT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_batch_forest FOREIGN KEY(forest_id) REFERENCES forests(id),
 CONSTRAINT fk_batch_user FOREIGN KEY(created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS supply_events (
 id INT AUTO_INCREMENT PRIMARY KEY,
 batch_id INT NOT NULL,
 event_type ENUM('Transport','Sawmill','Inspection') NOT NULL,
 actor_name VARCHAR(160) NOT NULL,
 from_location VARCHAR(190) NULL,
 to_location VARCHAR(190) NULL,
 details TEXT NULL,
 blockchain_tx VARCHAR(80) NULL,
 created_by INT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_event_batch FOREIGN KEY(batch_id) REFERENCES timber_batches(id) ON DELETE CASCADE,
 CONSTRAINT fk_event_user FOREIGN KEY(created_by) REFERENCES users(id)
) ENGINE=InnoDB;

-- Demo account: admin@timberchain.local / Password123!
INSERT IGNORE INTO users(name,email,password_hash,role)
VALUES('Demo Administrator','admin@timberchain.local',
'$2y$10$8yO6GYsSH1ZOhjPEpUYMc.d005bM7YGcCBLRWJda2i99g3S9Gz/ri','admin');
