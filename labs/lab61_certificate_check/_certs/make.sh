#!/bin/sh
# この演習専用の証明書を作り直す（有効期間は 100 年ほど）。鍵は公開しているので、ほかの用に使わないこと。
#   real.pem  … 正しい決済会社。認証局が pay.example 宛てに出した
#   self.pem  … 偽物 1。pay.example と名乗る、手作りの証明書（認証局は出していない）
#   other.pem … 偽物 2。認証局が、別の会社 other.example 宛てに出した本物の証明書
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
NEW="openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes -sha256 -days 36500"
leaf() { printf 'subjectAltName=DNS:%s' "$1"; }
$NEW -keyout "$T/ca.key" -out ca.pem -subj "/CN=Lab CA" \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign"
for p in real:pay.example other:other.example; do
  n=${p%%:*}; host=${p#*:}
  $NEW -CA ca.pem -CAkey "$T/ca.key" -keyout "$T/k" -out "$T/c" -subj "/CN=$host" \
    -addext "$(leaf "$host")" -addext "basicConstraints=critical,CA:FALSE"
  cat "$T/k" "$T/c" > "$n.pem"
done
$NEW -keyout "$T/k" -out "$T/c" -subj "/CN=pay.example" \
  -addext "$(leaf pay.example)" -addext "basicConstraints=critical,CA:FALSE"
cat "$T/k" "$T/c" > self.pem
