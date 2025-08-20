-- Database initialization script
-- This script sets up the initial database configuration

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create custom types if needed
DO $$ 
BEGIN
    -- Check if enum types exist and create them if they don't
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'Role') THEN
        CREATE TYPE "Role" AS ENUM ('ADMIN', 'MAINTAINER', 'CONTRIBUTOR', 'VIEWER');
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ModuleKind') THEN
        CREATE TYPE "ModuleKind" AS ENUM ('BACKEND', 'ANALYSER');
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ReleaseChannel') THEN
        CREATE TYPE "ReleaseChannel" AS ENUM ('STABLE', 'PRE');
    END IF;
END
$$;

-- Grant necessary permissions
GRANT ALL PRIVILEGES ON DATABASE qc_modules_hub TO qc_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO qc_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO qc_user;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO qc_user;

-- Set default permissions for future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO qc_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO qc_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO qc_user;
