// ユーティリティツールズ（utility-tools）のテーブル定義【第3版】（詳細設計書 第3版 4章・supabase/schema.sql と同じ内容）
// API（入力チェック・テーブル名の確認）と画面（変換・差分）の両方が読み込む。
export const APP_ID = 'utility-tools';

export const TABLES = [
  {
    "table": "utility_tools_grid",
    "label": "データ編集の表（1行＝表の1行）",
    "key": "grid",
    "kind": "seq",
    "pk": [
      "sort_order"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "cells",
        "field": "*",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      }
    ]
  },
  {
    "table": "utility_tools_settings",
    "label": "設定・画面の状態",
    "key": null,
    "keys": [
      "convert-op",
      "convert-input",
      "text",
      "text-tab",
      "diff-a",
      "diff-b",
      "regex",
      "password-options"
    ],
    "kind": "settings",
    "pk": [
      "key"
    ],
    "order": "key",
    "columns": [
      {
        "name": "key",
        "field": "key",
        "type": "text",
        "nullable": false,
        "pattern": "^[a-z0-9-]{1,40}$"
      },
      {
        "name": "value",
        "field": "value",
        "type": "jsonb",
        "nullable": false
      }
    ]
  }
];

export const tableByName = (name) => TABLES.find((t) => t.table === name);
