FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Konteyner ishga tushganda avval bazani tayyorlaydi, keyin serverni ishlatadi
CMD ["sh", "-c", "python init_db.py && python app.py"]

EXPOSE 5000
