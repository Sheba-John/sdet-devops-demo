#!/bin/bash
docker build -t sdet-tests .
docker run -v $(pwd)/logs:/app/logs sdet-tests
