import tiny_sqlite

import utilities/db_utils

type
  Language* = object
    display*: string
    id*: int
    language*: string
    country*: string

  Languages* = seq[Language]

#TODO: arrumar isso daqui para a definição nova, mudar as coisas do sqlite para nomes apropriados.
proc initLanguage*(display: string, id: int, language:string,country:string) : Language =
  # changed language_name to language_code
  return Language(display: display,id: id,language: language,country: country)

proc initLanguages*() : Languages =
  var languages: Languages = @[]

  for row in db.iterate("SELECT concat(language,'-',country),id,language,country FROM languages"):
    let (display,id,language,country) = (row.unpack((string, int,string,string)))
    languages.add(initLanguage(display = display,id = id,language = language,country = country))

  return languages
