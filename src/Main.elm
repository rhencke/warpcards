module Main exposing (main)

{-| Warpcards — ground floor.

A homage to HyperCard, built as an offline-first PWA. This is the foundation:
an empty, installable, offline page that renders nothing but a full-viewport
classic-Mac gray surface.

The card model, paint layer, and JavaScript scripting all come later — see
CLAUDE.md for the north star and roadmap. Keep effects behind ports so this
stays a pure Elm program.

-}

import Browser
import Html exposing (Html, div)
import Html.Attributes exposing (style)


main : Program () Model Msg
main =
    Browser.document
        { init = init
        , view = view
        , update = update
        , subscriptions = subscriptions
        }



-- MODEL


type alias Model =
    {}


init : () -> ( Model, Cmd Msg )
init () =
    ( {}, Cmd.none )



-- UPDATE


type Msg
    = NoOp


update : Msg -> Model -> ( Model, Cmd Msg )
update _ model =
    ( model, Cmd.none )



-- SUBSCRIPTIONS


subscriptions : Model -> Sub Msg
subscriptions _ =
    Sub.none



-- VIEW


view : Model -> Browser.Document Msg
view _ =
    { title = "Warpcards"
    , body = [ desktop ]
    }


{-| The (currently empty) Warpcards surface: classic-Mac gray, edge to edge.
-}
desktop : Html Msg
desktop =
    div
        [ style "position" "fixed"
        , style "inset" "0"
        , style "background" "#808080"
        ]
        []
