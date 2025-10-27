// TODOS tus 137 registros de Google Sheets
const datos = [
  {
    "id": 1,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DPnrHTgDBkl/",
    "descripcion": "Día Mundial de la Salud Mental: cuidar la mente en el trabajo."
  },
  {
    "id": 2,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DPI-otjDHa_/",
    "descripcion": "Reivindicación de empleos dignos y salud mental laboral."
  },
  {
    "id": 3,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DMqc_8CNs9A/",
    "descripcion": "Campaña sobre igualdad de género y salud en el trabajo."
  },
  {
    "id": 4,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DMHoSV1NWF4/",
    "descripcion": "Sentencia: permisos parentales de 8 semanas pagadas."
  },
  {
    "id": 5,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFND2x_qg9H/",
    "descripcion": "Reducción de jornada y prevención laboral."
  },
  {
    "id": 6,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DHwexVsq36d/",
    "descripcion": "Nuevos beneficios y horarios para trabajadores/as."
  },
  {
    "id": 7,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDpu5Kxq4I8/",
    "descripcion": "Derechos laborales en Navidad, prevención en el trabajo."
  },
  {
    "id": 8,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DEiZqcLKH9N/",
    "descripcion": "Riesgos psicosociales en el empleo y salud mental."
  },
  {
    "id": 9,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDPzsnfqiHD/",
    "descripcion": "Protocolos de seguridad y derechos laborales."
  },
  {
    "id": 10,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DMNEOemNVw4/",
    "descripcion": "Permisos retribuidos por cuidados laborales."
  },
  {
    "id": 11,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DOdWVBwjOwo/",
    "descripcion": "Victoria judicial: conciliación laboral y familiar."
  },
  {
    "id": 12,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIgpD4rqF54/",
    "descripcion": "Sentencia: nulidad del preaviso en contratos fijos discontinuos."
  },
  {
    "id": 13,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIJ0eaKKEGm/",
    "descripcion": "Derechos a preaviso adecuado y protección laboral."
  },
  {
    "id": 14,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DH22lh5KbDv/",
    "descripcion": "Sentencias favorables: justificación de ausencias y derechos."
  },
  {
    "id": 15,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBCTBWeq6TS/",
    "descripcion": "Despido nulo durante baja médica—protección legal."
  },
  {
    "id": 16,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DKSfviCKJnB/",
    "descripcion": "Despido con reducción de jornada declarado nulo."
  },
  {
    "id": 17,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DILUn4sq05u/",
    "descripcion": "Supremo: preaviso, derechos y sentencias laborales."
  },
  {
    "id": 18,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DHjg8d_KIN2/",
    "descripcion": "Sentencias: renta, igualdad y derechos laborales recientes."
  },
  {
    "id": 19,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDbcVukKlU4/",
    "descripcion": "Riesgos, igualdad salarial, sentencias laborales recientes."
  },
  {
    "id": 20,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBdPwZeq8rn/",
    "descripcion": "Permisos de maternidad dobles para monoparentales por sentencia."
  },
  {
    "id": 21,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DG7pR7yK_kv/",
    "descripcion": "Campañas e igualdad de género, elecciones sindicales."
  },
  {
    "id": 22,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DG88uXlKsES/",
    "descripcion": "Mujeres y democracia: igualdad sindical."
  },
  {
    "id": 23,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DLzOHwRtayp/",
    "descripcion": "Diversidad y derechos LGTBI en el trabajo."
  },
  {
    "id": 24,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBJMQ2IKbgX/",
    "descripcion": "Mujeres rurales: retos y realidades."
  },
  {
    "id": 25,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDPqqlBMYG9/",
    "descripcion": "Brecha salarial de género: denuncia UGT."
  },
  {
    "id": 26,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DLSGB-sq3IJ/",
    "descripcion": "Migrantes, mujeres y condiciones precarias."
  },
  {
    "id": 27,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DG8_2r2qrfW/",
    "descripcion": "Feminismo y avances sindicales."
  },
  {
    "id": 28,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DAAzQJRqHPI/",
    "descripcion": "Compilatorio de derechos y temas de igualdad."
  },
  {
    "id": 29,
    "categoria": "Igualdad de Género y Diversity",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DLZprR1N4j7/",
    "descripcion": "LGTBI, vacaciones, privacidad y diversidad."
  },
  {
    "id": 30,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DL4y5kDtsHB/",
    "descripcion": "Derecho a vacaciones, igualdad en fechas."
  },
  {
    "id": 31,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DMNEOemNVw4/",
    "descripcion": "Permisos retribuidos por cuidados laborales."
  },
  {
    "id": 32,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DMHoSV1NWF4/",
    "descripcion": "Permiso parental pagado 8 semanas por sentencia."
  },
  {
    "id": 33,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DA1aqS7qIkG/",
    "descripcion": "Permiso por fuerza mayor familiar de 4 días."
  },
  {
    "id": 34,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DF5fOe_quYf/",
    "descripcion": "Subida SMI y derechos asociados a jornadas."
  },
  {
    "id": 35,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DHwexVsq36d/",
    "descripcion": "Nuevos beneficios y horarios para trabajadores/as."
  },
  {
    "id": 36,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFqaLlEqmJa/",
    "descripcion": "Permisos extraordinarios y derechos en la jornada."
  },
  {
    "id": 37,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFs-WYdK04j/",
    "descripcion": "Actualización del mínimo salarial y jornadas."
  },
  {
    "id": 38,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DNP_EysNy0e/",
    "descripcion": "Convenios, negociación y permisos sindicales."
  },
  {
    "id": 39,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DNiILiVMGZ_/",
    "descripcion": "Jóvenes y salud: conciliación y derechos."
  },
  {
    "id": 40,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DNksUlAMQ01/",
    "descripcion": "Derechos reproductivos, permisos médicos y participación juvenil."
  },
  {
    "id": 41,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DP_AoGujB1J/",
    "descripcion": "Acciones visuales y campañas de actualidad sindical."
  },
  {
    "id": 42,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJIBFDfq495/",
    "descripcion": "Manifestación del 1 de Mayo por derechos y justicia."
  },
  {
    "id": 43,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DAAzQJRqHPI/",
    "descripcion": "Resumen de iniciativas recientes del sindicato."
  },
  {
    "id": 44,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DK_6wlJMj41/",
    "descripcion": "Permisos retribuidos y herramientas sindicales."
  },
  {
    "id": 45,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBriZQ7KVlV/",
    "descripcion": "Huelga de conductores: seguridad vial y derechos."
  },
  {
    "id": 46,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DItNI8aKh5a/",
    "descripcion": "Reels de justicia social y activismo sindical."
  },
  {
    "id": 47,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DHWexVsq36d/",
    "descripcion": "Agradecimientos y mejoras laborales."
  },
  {
    "id": 48,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DARPpnbKEkc/",
    "descripcion": "Acción contra la trata y explotación sexual."
  },
  {
    "id": 49,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DC1Re_cqHsk/",
    "descripcion": "Permisos climáticos y lucha sindical."
  },
  {
    "id": 50,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DChTsIlsOzy/",
    "descripcion": "Compilación de logros y prevención sindical."
  },
  {
    "id": 51,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DOdWVBwjOwo/",
    "descripcion": "Victoria judicial: conciliación laboral y familiar."
  },
  {
    "id": 52,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIgpD4rqF54/",
    "descripcion": "Sentencia: nulidad del preaviso en contratos fijos discontinuos."
  },
  {
    "id": 53,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DH22lh5KbDv/",
    "descripcion": "Sentencias favorables: justificación de ausencias y derechos."
  },
  {
    "id": 54,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DKSfviCKJnB/",
    "descripcion": "Despido con reducción de jornada declarado nulo."
  },
  {
    "id": 55,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DILUn4sq05u/",
    "descripcion": "Supremo: preaviso, derechos y sentencias laborales."
  },
  {
    "id": 56,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DHjg8d_KIN2/",
    "descripcion": "Sentencias: renta, igualdad y derechos laborales recientes."
  },
  {
    "id": 57,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDbcVukKlU4/",
    "descripcion": "Riesgos, igualdad salarial, sentencias laborales recientes."
  },
  {
    "id": 58,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBdPwZeq8rn/",
    "descripcion": "Permisos de maternidad dobles para monoparentales por sentencia."
  },
  {
    "id": 59,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJ9rB15qTqa/",
    "descripcion": "Actualidad sobre derechos y sentencias recientes."
  },
  {
    "id": 60,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJ6EF5nK1fr/",
    "descripcion": "Novedades en derechos laborales incapacidad y propios."
  },
  {
    "id": 61,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DI1wJPnKop8/",
    "descripcion": "Manifestación 1º de Mayo: jornada, igualdad y salud."
  },
  {
    "id": 62,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIyjz6SqIQc/",
    "descripcion": "Compromiso contra accidentes laborales y salarios dignos."
  },
  {
    "id": 63,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DItNI8aKh5a/",
    "descripcion": "Reels sobre derechos, justicia y activismo sindical."
  },
  {
    "id": 64,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJIBFDfq495/",
    "descripcion": "Marchas y demandas por trabajo digno y justicia social."
  },
  {
    "id": 65,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIgpD4rqF54/",
    "descripcion": "Nulidad del preaviso en contratos: éxito judicial."
  },
  {
    "id": 66,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIayb0oqdFB/",
    "descripcion": "Prevención de accidentes, privacidad y protecciones laborales."
  },
  {
    "id": 67,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIPEjX7qr9T/",
    "descripcion": "Sentencia contra el preaviso corto en discontinuos."
  },
  {
    "id": 68,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DILUn4sq05u/",
    "descripcion": "Derecho a salario, campañas y logros sindicales."
  },
  {
    "id": 69,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIJ0eaKKEGm/",
    "descripcion": "Victoria derecho al preaviso y método de comunicación."
  },
  {
    "id": 70,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DIIqbsfqpEn/",
    "descripcion": "Promoción derechos de salud y permisos laborales."
  },
  {
    "id": 71,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJ9rB15qTqa/",
    "descripcion": "Labor rights, inclusion and health awareness."
  },
  {
    "id": 72,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJ6EF5nK1fr/",
    "descripcion": "Derechos a días propios, protección de discapacidad."
  },
  {
    "id": 73,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJIBFDfq495/",
    "descripcion": "Manifestación 1º de Mayo, condiciones laborales."
  },
  {
    "id": 74,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DJIBFDfq495/",
    "descripcion": "Sentencias laborales y manifestaciones sindicales."
  },
  {
    "id": 75,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFND2x_qg9H/",
    "descripcion": "Prevención y derechos en reducción de jornada."
  },
  {
    "id": 76,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFqaLlEqmJa/",
    "descripcion": "Reels sobre permisos extraordinarios de los trabajadores."
  },
  {
    "id": 77,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFs-WYdK04j/",
    "descripcion": "Información sobre salario mínimo y condiciones."
  },
  {
    "id": 78,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFqaLlEqmJa/",
    "descripcion": "Labor rights on workplace risks."
  },
  {
    "id": 79,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFqaLlEqmJa/",
    "descripcion": "Right to fair hours and workplace health."
  },
  {
    "id": 80,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DFND2x_qg9H/",
    "descripcion": "Minimum wage update, health campaigns and labor changes."
  },
  {
    "id": 81,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DE2Nbcsii6s/",
    "descripcion": "Jornada laboral, salud, prevención y conciliación."
  },
  {
    "id": 82,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DEzwp4oKxt7/",
    "descripcion": "Salud, prevención y campañas por derechos."
  },
  {
    "id": 83,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DEiZqcLKH9N/",
    "descripcion": "Riesgos psicosociales y bienestar en el trabajo."
  },
  {
    "id": 84,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DEPtKOSqTSe/",
    "descripcion": "Reconocimiento médico, salud laboral y sindicalismo."
  },
  {
    "id": 85,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDuvrz1K-6L/",
    "descripcion": "Condiciones laborales en navidad y jornadas extraordinarias."
  },
  {
    "id": 86,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDpu5Kxq4I8/",
    "descripcion": "Guías para trabajadoras, navidad y prevención de riesgo."
  },
  {
    "id": 87,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDonDo5ifiV/",
    "descripcion": "Importancia del EPI y la seguridad laboral."
  },
  {
    "id": 88,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDbcVukKlU4/",
    "descripcion": "Riesgos, igualdad y sentencias laborales."
  },
  {
    "id": 89,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDPzsnfqiHD/",
    "descripcion": "Seguridad, igualdad salarial y actualizaciones legislativas."
  },
  {
    "id": 90,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDPqqlBMYG9/",
    "descripcion": "Brecha salarial y transparencia europea."
  },
  {
    "id": 91,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDH3mZ-KyHL/",
    "descripcion": "Legislación europea, igualdad salarial, y permisos climáticos."
  },
  {
    "id": 92,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DDHUUKKsx6R/",
    "descripcion": "Permisos climáticos, acuerdos sindicales y jornadas."
  },
  {
    "id": 93,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DC9rk4Wqe1B/",
    "descripcion": "Permiso laboral por fenómenos meteorológicos extremos."
  },
  {
    "id": 94,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DC1Re_cqHsk/",
    "descripcion": "Permiso climático y campañas contra violencia de género."
  },
  {
    "id": 95,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DCy1K7Lqpqj/",
    "descripcion": "Jornada legar, permisos climáticos y derechos sociales."
  },
  {
    "id": 96,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DCypq6Dqv7_/",
    "descripcion": "Condena y compromiso contra la violencia de género."
  },
  {
    "id": 97,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DChTsIlsOzy/",
    "descripcion": "Compilado clima, jubilación y salud."
  },
  {
    "id": 98,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DCWt_RWK2N4/",
    "descripcion": "Accidente in itinere: explicación y derechos laborales."
  },
  {
    "id": 99,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DB1jIBMqEpD/",
    "descripcion": "Huelga autobuses y campañas de prevención."
  },
  {
    "id": 100,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBzPH7VKHmj/",
    "descripcion": "Protección laboral ante fenómenos meteorológicos."
  },
  {
    "id": 101,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DByl2xRKRLZ/",
    "descripcion": "Campañas contra violencia machista y defensa de derechos."
  },
  {
    "id": 102,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBvkf4iqt8o/",
    "descripcion": "Despido disciplinario en Stellantis por conductas sexistas."
  },
  {
    "id": 103,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBriZQ7KVlV/",
    "descripcion": "Huelga conductores: seguridad y jubilación anticipada."
  },
  {
    "id": 104,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBqZ_dSK1NM/",
    "descripcion": "Rulings, seguridad laboral y campañas de justicia."
  },
  {
    "id": 105,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBixNG1KMAm/",
    "descripcion": "Prácticas de Halloween, cambios de horario y huelgas."
  },
  {
    "id": 106,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBiun1QqHYz/",
    "descripcion": "Semana europea seguridad y salud laboral y retos digitales."
  },
  {
    "id": 107,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBgjmi1qFcB/",
    "descripcion": "Fechas de huelga y protección digital."
  },
  {
    "id": 108,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBdPwZeq8rn/",
    "descripcion": "Sentencia doble permiso maternidad monoparental."
  },
  {
    "id": 109,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBb6G-BKq5j/",
    "descripcion": "Huelga por jubilación y seguridad transportes."
  },
  {
    "id": 110,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBbEbl8KHEO/",
    "descripcion": "Salud laboral: maternidad, embarazo y acoso."
  },
  {
    "id": 111,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBZcQ50qhT-/",
    "descripcion": "Actualidad derechos laborales y despidos."
  },
  {
    "id": 112,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBO1JudKS_d/",
    "descripcion": "Acoso laboral, derechos y sentencias."
  },
  {
    "id": 113,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBOyRy8KzyU/",
    "descripcion": "Indemnización por retraso en adaptación de jornada."
  },
  {
    "id": 114,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBL_rdcK7Rx/",
    "descripcion": "Igualdad, permisos y realidad de mujeres rurales."
  },
  {
    "id": 115,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBJMQ2IKbgX/",
    "descripcion": "Día internacional de mujeres rurales CLM."
  },
  {
    "id": 116,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBHAWUXKPZX/",
    "descripcion": "Doble discriminación y protagonismo rural femenino."
  },
  {
    "id": 117,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBD0VuFqO3o/",
    "descripcion": "Iniciativas rurales, despidos y salud."
  },
  {
    "id": 118,
    "categoria": "Sentencias Judiciales y Derechos Legales",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DBCTBWeq6TS/",
    "descripcion": "Despido nulo durante baja médica: condena empresarial."
  },
  {
    "id": 119,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DA_WAQRKSij/",
    "descripcion": "Mujeres empresarias, despidos y igualdad."
  },
  {
    "id": 120,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DA-pqwVKaZk/",
    "descripcion": "Empleo, igualdad y condiciones de trabajo."
  },
  {
    "id": 121,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DA9LySdKMgV/",
    "descripcion": "Día Mundial de la Salud Mental: riesgos laborales y protección."
  },
  {
    "id": 122,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DA9KSfoq95t/",
    "descripcion": "Normativa de protección de la salud mental laboral."
  },
  {
    "id": 123,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DA1aqS7qIkG/",
    "descripcion": "Permiso laboral de 4 días por fuerza mayor."
  },
  {
    "id": 124,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DA1W1hgKRJ2/",
    "descripcion": "Planes de igualdad, salud y justicia social."
  },
  {
    "id": 125,
    "categoria": "Salud Laboral y Bienestar",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DAm68FBKRHz/",
    "descripcion": "Campañas sobre salud mental, derechos y reducción de jornada."
  },
  {
    "id": 126,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DAYuNZLKbq6/",
    "descripcion": "Protestas por reducción de jornada a 37,5h semanales."
  },
  {
    "id": 127,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DARPpnbKEkc/",
    "descripcion": "Lucha contra la trata y explotación, enfoque de género."
  },
  {
    "id": 128,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/DAAzQJRqHPI/",
    "descripcion": "Reels sobre derechos laborales y sociales recientes."
  },
  {
    "id": 129,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C_-l0h-KvrK/",
    "descripcion": "Luchas sociales recientes y reducción de jornada."
  },
  {
    "id": 130,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C_x_k3sqW2t/",
    "descripcion": "Nuevos derechos para empleadas del hogar."
  },
  {
    "id": 131,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C_a8Bkjq5TU/",
    "descripcion": "Campaña reducción jornada laboral a 37,5h."
  },
  {
    "id": 132,
    "categoria": "Igualdad de Género y Diversidad",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C_aFZ_jq3Sd/",
    "descripcion": "Vulnerabilidad de género, mejora de derechos y salud mental."
  },
  {
    "id": 133,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C_K9lFXKaPX/",
    "descripcion": "Respuestas a alta médica según contexto y contingencia."
  },
  {
    "id": 134,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C_IEKGcq55U/",
    "descripcion": "Actualización derechos, soporte legal y jornada."
  },
  {
    "id": 135,
    "categoria": "Permisos, Jornadas y Conciliación",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C_Acl0kqxpI/",
    "descripcion": "Respuestas a bajas, ayuda legal y seguridad en el trabajo."
  },
  {
    "id": 136,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C-25ZgSq8BO/",
    "descripcion": "Derechos baja médica, juventud y vivienda."
  },
  {
    "id": 137,
    "categoria": "Campañas y Noticias",
    "enlace": "https://www.instagram.com/fesmcugtclm/reel/C-2DP9kqOko/",
    "descripcion": "Ley de paridad y accidentes laborales."
  }
];

// [MANTENEMOS LAS MISMAS FUNCIONES DE BÚSQUEDA]

function cargarDatos() {
    console.log('✅ Datos cargados:', datos.length, 'registros');
    mostrarResultados(datos);
    actualizarContador(datos.length);
}

function mostrarResultados(resultados) {
    const contenedor = document.getElementById('resultados');
    
    if (resultados.length === 0) {
        contenedor.innerHTML = `
            <div class="no-resultados">
                <h3>😕 No se encontraron resultados</h3>
                <p>Intenta con otros términos de búsqueda o cambia la categoría</p>
            </div>
        `;
        return;
    }
    
    contenedor.innerHTML = resultados.map(item => `
        <div class="item-resultado">
            <h3>${item.categoria}</h3>
            <p>${item.descripcion}</p>
            <a href="${item.enlace}" target="_blank" class="enlace-ig">
                📱 Ver en Instagram
            </a>
        </div>
    `).join('');
}

function actualizarContador(cantidad) {
    document.getElementById('contador').textContent = `📊 ${cantidad} resultados encontrados`;
}

function buscarContenido() {
    const textoBusqueda = document.getElementById('buscador').value.toLowerCase();
    const categoriaSeleccionada = document.getElementById('categoriaFiltro').value;
    
    const resultados = datos.filter(item => {
        const coincideTexto = item.descripcion.toLowerCase().includes(textoBusqueda) || 
                             item.categoria.toLowerCase().includes(textoBusqueda);
        const coincideCategoria = !categoriaSeleccionada || item.categoria === categoriaSeleccionada;
        
        return coincideTexto && coincideCategoria;
    });
    
    mostrarResultados(resultados);
    actualizarContador(resultados.length);
}

function limpiarFiltros() {
    document.getElementById('buscador').value = '';
    document.getElementById('categoriaFiltro').value = '';
    buscarContenido();
}

document.addEventListener('DOMContentLoaded', function() {
    cargarDatos();
    document.getElementById('buscador').addEventListener('input', buscarContenido);
    document.getElementById('categoriaFiltro').addEventListener('change', buscarContenido);
    document.getElementById('btnLimpiar').addEventListener('click', limpiarFiltros);
});