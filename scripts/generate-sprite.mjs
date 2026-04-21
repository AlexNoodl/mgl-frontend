#!/usr/bin/env node
/**
 * Добавление иконок в  SVG-спрайт из файлов в src/assets/icons/
 * Запуск: node scripts/generate-sprite.mjs
 *
 * 1) Закинуть новую иконку в формате SVG в src/assets/icons/ и запустите скрипт
 * 2) Запустить скрипт
 * 3) Иконка добавится в спрайт с id равным имя файла без разрешения (например, arrow-left.svg будет добавлена как <symbol id="arrow-left">)
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from "fs"
import { basename, dirname, extname, join } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, "..")
const ICONS_DIR = join(ROOT, "src", "assets", "icons")
const SPRITE_PATH = join(ROOT, "public", "sprite.svg")

/**
 * Парсим SVG-файл
 */
function parseSvgFile(filePath) {
    const content = readFileSync(filePath, "utf-8")

    const viewBoxMatch = content.match(/viewBox="([^"]+)"/)
    const viewBox = viewBoxMatch ? viewBoxMatch[1] : "0 0 24 24"

    const innerMatch = content.match(/<svg[^>]*>([\s\S]*)<\/svg>/i)
    const inner = innerMatch ? innerMatch[1].trim() : ""

    return { viewBox, inner }
}

/**
 * Парсим спрайт готовый
 */
function parseExistingSprite(spritePath) {
    if (!existsSync(spritePath)) return {}

    const content = readFileSync(spritePath, "utf-8")
    const symbols = {}

    const symbolRegex = /<symbol\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/symbol>/g
    let match

    while ((match = symbolRegex.exec(content)) !== null) {
        symbols[match[1]] = match[0]
    }

    return symbols
}

/**
 * Функция для добавления новых иконок в спрайт
 * 1) Проверяем есть ли папка с иконками
 * 2) Считываем иконки
 * 3) Парсим спрайт
 * 4) В цикле парсим иконки
 * 5) Собираем новый спрайт
 * 6) Записываем новый спрайт
 */
function generateSprite() {
    if (!existsSync(ICONS_DIR)) {
        console.log(`Директория ${ICONS_DIR} не найдена`)
        process.exit(0)
    }

    const svgFiles = readdirSync(ICONS_DIR).filter(
        (f) => extname(f).toLowerCase() === ".svg",
    )

    if (svgFiles.length === 0) {
        console.log("Нет SVG-файлов в src/assets/icons/")
        process.exit(0)
    }

    const existingSymbols = parseExistingSprite(SPRITE_PATH)

    for (const file of svgFiles) {
        const id = basename(file, extname(file))
        const filePath = join(ICONS_DIR, file)

        try {
            const { viewBox, inner } = parseSvgFile(filePath)
            const symbolContent = `  <symbol id="${id}" viewBox="${viewBox}">\n    ${inner.replace(/\n/g, "\n    ")}\n  </symbol>`

            if (existingSymbols[id]) {
                console.log(`Обновлена иконка: ${id}`)
            } else {
                console.log(`Добавлена иконка: ${id}`)
            }

            existingSymbols[id] = symbolContent
        } catch (err) {
            console.error(`Ошибка при обработке ${file}:`, err.message)
        }
    }

    const symbolsContent = Object.values(existingSymbols).join("\n\n")
    const sprite = `<svg xmlns="http://www.w3.org/2000/svg">\n${symbolsContent}\n</svg>\n`

    writeFileSync(SPRITE_PATH, sprite, "utf-8")
    console.log(`Спрайт обновлён: ${SPRITE_PATH}`)
    console.log(`Всего иконок: ${Object.keys(existingSymbols).length}`)
}

generateSprite()

