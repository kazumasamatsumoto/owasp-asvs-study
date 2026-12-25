#!/bin/sh
# この演習専用の証明書を作り直す（有効期間は 100 年ほど）。鍵は公開しているので、ほかの用に使わないこと。
#   ca.pem   … ブラウザが信じる認証局
#   shop.pem … お店。認証局が cake.example 宛てに出した
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
NEW="openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes -sha256 -days 36500"
$NEW -keyout "$T/ca.key" -out ca.pem -subj "/CN=Lab CA" \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign"
$NEW -CA ca.pem -CAkey "$T/ca.key" -keyout "$T/k" -out "$T/c" -subj "/CN=cake.example" \
  -addext "subjectAltName=DNS:cake.example" -addext "basicConstraints=critical,CA:FALSE"
cat "$T/k" "$T/c" > shop.pem
