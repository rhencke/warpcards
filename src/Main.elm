module Main exposing (main)

{-| Warpcards — ground floor.

A homage to HyperCard, built as an offline-first PWA. This is the foundation:
an installable, offline page that renders a single blank card, centered on the
graphite desktop.

The card model, paint layer, and block scripting all come later — see
CLAUDE.md for the north star and roadmap. Keep effects behind ports so this
stays a pure Elm program.

-}

import Browser
import Html exposing (Html, div)
import Html.Attributes exposing (class)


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
    , body = [ surface ]
    }


{-| The graphite "desktop" with a single blank card centered on it.

The card's aspect ratio and orientation (portrait vs. landscape) are handled in
CSS — it follows the device via an orientation media query, fit and centered with
Material-style elevation. No model state yet; just the view.

-}
surface : Html Msg
surface =
    div [ class "wc-surface" ]
        [ div [ class "wc-card" ] [] ]
