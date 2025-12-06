FROM postgres:15

# Set environment variables for the database
ENV POSTGRES_USER=admin \
    POSTGRES_PASSWORD=asdmin \
    POSTGRES_DB=gardenia

# Expose the default PostgreSQL port
EXPOSE 5432