#!/usr/bin/env bash
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
	CREATE DATABASE master;
	CREATE ROLE odoo WITH LOGIN PASSWORD 'odoo19@2025' CREATEDB;
EOSQL
