import { query } from './db';

export async function initDatabase() {
    try {
        // 1. Settings Table
        await query(`
            CREATE TABLE IF NOT EXISTS site_settings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                \`key\` VARCHAR(50) UNIQUE NOT NULL,
                \`value\` TEXT,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // 2. Navbar Menus Table
        await query(`
            CREATE TABLE IF NOT EXISTS navbar_menus (
                id INT AUTO_INCREMENT PRIMARY KEY,
                label VARCHAR(100) NOT NULL,
                href VARCHAR(255) NOT NULL,
                sort_order INT DEFAULT 0,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // 3. Custom Pages Table
        await query(`
            CREATE TABLE IF NOT EXISTS custom_pages (
                id INT AUTO_INCREMENT PRIMARY KEY,
                slug VARCHAR(100) UNIQUE NOT NULL,
                title VARCHAR(255) NOT NULL,
                content LONGTEXT,
                is_published BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // 3.1 Admins Table
        await query(`
            CREATE TABLE IF NOT EXISTS admins (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                name VARCHAR(100),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // 4. Hero Section Table
        await query(`
            CREATE TABLE IF NOT EXISTS hero_section (
                id INT PRIMARY KEY DEFAULT 1,
                title VARCHAR(255),
                subtitle VARCHAR(255),
                image_url VARCHAR(500),
                image_urls TEXT,
                image_labels TEXT,
                image_links TEXT,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                CONSTRAINT one_row CHECK (id = 1)
            )
        `);

        // 4.1. Migration: Add columns if they don't exist (handle existing DBs)
        try {
            const columns = await query('SHOW COLUMNS FROM hero_section');
            const colNames = (columns as any[]).map(c => c.Field);
            if (!colNames.includes('image_labels')) {
                await query('ALTER TABLE hero_section ADD COLUMN image_labels TEXT AFTER image_urls');
            }
            if (!colNames.includes('image_links')) {
                await query('ALTER TABLE hero_section ADD COLUMN image_links TEXT AFTER image_labels');
            }
        } catch (migErr) {
            console.error('Migration error for hero_section:', migErr);
        }

        // 4.2. Projects Table (Project Reference)
        await query(`
            CREATE TABLE IF NOT EXISTS projects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                category VARCHAR(100) DEFAULT 'General',
                image_url VARCHAR(500),
                description TEXT,
                sort_order INT DEFAULT 0,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        // 5. Seed Default Settings if empty
        const settingsCount = await query('SELECT COUNT(*) as count FROM site_settings') as any[];
        if (settingsCount[0].count === 0) {
            await query(`
                INSERT INTO site_settings (\`key\`, \`value\`) VALUES 
                ('site_name', 'D-CEM COMPANY'),
                ('site_subtitle', 'COMPANY LIMITED'),
                ('site_logo', ''),
                ('footer_copyright', 'Copyright © 2026. d-cem.co.th. Designed by D-CEM Company Limited'),
                ('contact_email', 'info@d-cem.co.th'),
                ('contact_phone', '+66 2-683-6014'),
                ('contact_address', '123/456 Rama 9 Rd, Huai Khwang, Bangkok 10310'),
                ('contact_google_map', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.550186591016!2d100.5630!3d13.7563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ1JzIyLjciTiAxMDDCsDMzJzQ2LjgiRQ!5e0!3m2!1sen!2sth!4v1620000000000!5m2!1sen!2sth'),
                ('contact_image', '')
            `);
        }

        // 6. Seed Default Menu if empty
        const menuCount = await query('SELECT COUNT(*) as count FROM navbar_menus') as any[];
        if (menuCount[0].count === 0) {
            await query(`
                INSERT INTO navbar_menus (label, href, sort_order) VALUES 
                ('HOME', '/', 0),
                ('OVERVIEW', '/overview', 1),
                ('SERVICES', '/service', 2),
                ('BIM', '/bim', 3),
                ('CONTACT', '/contact', 4)
            `);
        }

        // 7. Seed Default Admin if empty
        const adminCount = await query('SELECT COUNT(*) as count FROM admins') as any[];
        if (adminCount[0].count === 0) {
            // Using plain text for now as requested/provided, but usually should be hashed
            await query(`
                INSERT INTO admins (username, password, name) VALUES 
                ('spkadmin', 'Spk@bkk789', 'Administrator')
            `);
        }

        console.log('Database initialized successfully');
    } catch (error) {
        console.error('Failed to initialize database:', error);
    }
}
