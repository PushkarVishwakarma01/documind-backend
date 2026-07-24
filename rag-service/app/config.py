from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    internal_api_key: str = "E7qN9!xP4@Lm2#Vr8$Kd1%Yt6^Hs3&Jw9*Qf5(Zc7)Bn0_Ua2+Gp4=Rx8Mj1Cv6Dz"
    database_url: str = "postgresql://documind:documind@localhost:5432/documind"
    gemini_api_key: str = ""
    embedding_model: str = "gemini-embedding-001"
    embedding_dimensions: int = 768
    chat_model: str = "gemini-3.5-flash"

    class Config:
        env_file = ".env"


settings = Settings()
