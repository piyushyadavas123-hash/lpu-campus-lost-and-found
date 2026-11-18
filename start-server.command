#!/bin/bash
cd "$(dirname "$0")"
echo "================================================================"
echo " Starting LPU Campus Connect Local Server..."
echo " Opening http://localhost:8000 in your browser..."
echo "================================================================"
open http://localhost:8000
python3 server.py 8000
